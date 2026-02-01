# expense_tracker.py - WITH POSTGRESQL
import os
import psycopg2
from datetime import datetime

def get_db_connection():
    """Connect to PostgreSQL database"""
    return psycopg2.connect(
        host=os.getenv('DB_HOST', 'localhost'),
        port=os.getenv('DB_PORT', '5432'),
        database=os.getenv('DB_NAME', 'expense_tracker'),
        user=os.getenv('DB_USER', 'expense_user'),
        password=os.getenv('DB_PASSWORD', 'expense_pass')
    )

def add_expense(item, amount, category, date):
    """Add expense to database"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO expenses (item, amount, category, date)
        VALUES (%s, %s, %s, %s)
        RETURNING id
    ''', (item, amount, category, date))
    expense_id = cursor.fetchone()[0]
    conn.commit()
    cursor.close()
    conn.close()
    return expense_id

def list_expenses():
    """List all expenses from database"""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        SELECT id, item, amount, category, date
        FROM expenses
        ORDER BY date DESC
    ''')
    expenses = cursor.fetchall()
    cursor.close()
    conn.close()
    return expenses

def main():
    """Main program"""
    print("=" * 40)
    print("Welcome to Your Expense Tracker!")
    print("=" * 40)
    
    while True:
        print("\n1. Add Expense")
        print("2. List All Expenses")
        print("3. Exit")
        
        choice = input("\nChoose an option: ")
        
        if choice == '1':
            item = input("What did you spend money on? ")
            amount = float(input("How much did you spend? $"))
            category = input("Category (Food/Transport/Entertainment/Other): ")
            date = input("Date (YYYY-MM-DD) or press Enter for today: ")
            if not date:
                date = datetime.now().strftime('%Y-%m-%d')
            
            expense_id = add_expense(item, amount, category, date)
            print(f"✓ Expense #{expense_id} added successfully!")
            
        elif choice == '2':
            expenses = list_expenses()
            if not expenses:
                print("No expenses found.")
            else:
                print("\n" + "=" * 60)
                print("Your Expenses:")
                print("=" * 60)
                total = 0
                for exp in expenses:
                    print(f"#{exp[0]} | {exp[1]} | ${exp[2]:.2f} | {exp[3]} | {exp[4]}")
                    total += exp[2]
                print("-" * 60)
                print(f"Total: ${total:.2f}")
                print("=" * 60)
                
        elif choice == '3':
            print("Goodbye!")
            break
        else:
            print("Invalid option. Try again.")

if __name__ == '__main__':
    main()
    