"""
Database operations for expense tracker
Handles all PostgreSQL interactions
"""
import os
import psycopg2
from psycopg2.extras import RealDictCursor
from decimal import Decimal

def get_connection():
    """Create and return a database connection"""
    return psycopg2.connect(
        host=os.getenv('DB_HOST', 'localhost'),
        port=os.getenv('DB_PORT', '5432'),
        database=os.getenv('DB_NAME', 'expense_tracker'),
        user=os.getenv('DB_USER', 'expense_user'),
        password=os.getenv('DB_PASSWORD', 'expense_pass'),
        cursor_factory=RealDictCursor  # Returns dicts instead of tuples
    )

def serialize_expense(expense):
    """Convert Decimal amounts to float for JSON serialization"""
    if expense:
        expense = dict(expense)
        if 'amount' in expense:
            expense['amount'] = float(expense['amount'])
        if 'date' in expense:
            expense['date'] = str(expense['date'])
        if 'created_at' in expense:
            expense['created_at'] = str(expense['created_at'])
    return expense

def add_expense(item, amount, category, date):
    """Add a new expense to the database"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        INSERT INTO expenses (item, amount, category, date)
        VALUES (%s, %s, %s, %s)
        RETURNING id
    ''', (item, amount, category, date))
    
    expense_id = cursor.fetchone()['id']
    
    conn.commit()
    cursor.close()
    conn.close()
    
    return expense_id

def list_expenses(category=None):
    """List all expenses, optionally filtered by category"""
    conn = get_connection()
    cursor = conn.cursor()
    
    if category:
        cursor.execute('''
            SELECT * FROM expenses 
            WHERE category = %s
            ORDER BY date DESC, created_at DESC
        ''', (category,))
    else:
        cursor.execute('''
            SELECT * FROM expenses 
            ORDER BY date DESC, created_at DESC
        ''')
    
    expenses = cursor.fetchall()
    cursor.close()
    conn.close()
    
    # Serialize all expenses
    return [serialize_expense(expense) for expense in expenses]

def get_expense(expense_id):
    """Get a single expense by ID"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM expenses WHERE id = %s', (expense_id,))
    expense = cursor.fetchone()
    
    cursor.close()
    conn.close()
    
    return serialize_expense(expense)

def update_expense(expense_id, data):
    """Update an existing expense"""
    conn = get_connection()
    cursor = conn.cursor()
    
    # Build dynamic UPDATE query for provided fields
    allowed_fields = ['item', 'amount', 'category', 'date']
    fields = []
    values = []
    
    for key, value in data.items():
        if key in allowed_fields:
            fields.append(f"{key} = %s")
            values.append(value)
    
    if not fields:
        cursor.close()
        conn.close()
        return False
    
    values.append(expense_id)
    query = f"UPDATE expenses SET {', '.join(fields)} WHERE id = %s"
    
    cursor.execute(query, values)
    rows_affected = cursor.rowcount
    
    conn.commit()
    cursor.close()
    conn.close()
    
    return rows_affected > 0

def delete_expense(expense_id):
    """Delete an expense"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute('DELETE FROM expenses WHERE id = %s', (expense_id,))
    rows_affected = cursor.rowcount
    
    conn.commit()
    cursor.close()
    conn.close()
    
    return rows_affected > 0

def get_stats_by_category():
    """Get expense statistics grouped by category"""
    conn = get_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT 
            category,
            COUNT(*) as count,
            SUM(amount) as total,
            AVG(amount) as average
        FROM expenses
        GROUP BY category
        ORDER BY total DESC
    ''')
    
    stats = cursor.fetchall()
    cursor.close()
    conn.close()
    
    # Serialize
    result = []
    for stat in stats:
        result.append({
            'category': stat['category'],
            'count': stat['count'],
            'total': float(stat['total']),
            'average': float(stat['average'])
        })
    
    return result
