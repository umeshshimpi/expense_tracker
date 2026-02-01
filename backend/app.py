"""
Flask REST API for Expense Tracker
Provides CRUD operations for expenses
"""
from flask import Flask, jsonify, request
from flask_cors import CORS
import database

app = Flask(__name__)
CORS(app)  # Allow frontend to call API

# Health check
@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'API is running'})

# CREATE - Add new expense
@app.route('/api/expenses', methods=['POST'])
def create_expense():
    """Create a new expense"""
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['item', 'amount', 'category', 'date']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        expense_id = database.add_expense(
            data['item'],
            float(data['amount']),
            data['category'],
            data['date']
        )
        
        # Return the created expense
        expense = database.get_expense(expense_id)
        return jsonify(expense), 201
    except ValueError as e:
        return jsonify({'error': 'Invalid amount value'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# READ - Get all expenses
@app.route('/api/expenses', methods=['GET'])
def get_expenses():
    """Get all expenses with optional filtering"""
    try:
        # Get query parameters for filtering
        category = request.args.get('category')
        
        expenses = database.list_expenses(category=category)
        total = sum(float(e['amount']) for e in expenses)
        
        return jsonify({
            'expenses': expenses,
            'count': len(expenses),
            'total': round(total, 2)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# READ - Get single expense by ID
@app.route('/api/expenses/<int:expense_id>', methods=['GET'])
def get_expense(expense_id):
    """Get a single expense by ID"""
    try:
        expense = database.get_expense(expense_id)
        if not expense:
            return jsonify({'error': 'Expense not found'}), 404
        return jsonify(expense)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# UPDATE - Edit expense
@app.route('/api/expenses/<int:expense_id>', methods=['PUT'])
def update_expense(expense_id):
    """Update an existing expense"""
    try:
        data = request.json
        
        # Validate amount if provided
        if 'amount' in data:
            data['amount'] = float(data['amount'])
        
        success = database.update_expense(expense_id, data)
        if not success:
            return jsonify({'error': 'Expense not found'}), 404
        
        # Return updated expense
        expense = database.get_expense(expense_id)
        return jsonify(expense)
    except ValueError as e:
        return jsonify({'error': 'Invalid amount value'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# DELETE - Remove expense
@app.route('/api/expenses/<int:expense_id>', methods=['DELETE'])
def delete_expense(expense_id):
    """Delete an expense"""
    try:
        success = database.delete_expense(expense_id)
        if not success:
            return jsonify({'error': 'Expense not found'}), 404
        return '', 204
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Statistics endpoint
@app.route('/api/expenses/stats', methods=['GET'])
def get_stats():
    """Get expense statistics by category"""
    try:
        stats = database.get_stats_by_category()
        return jsonify(stats)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
