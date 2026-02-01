-- Initialize expense_tracker database
-- This script runs automatically when the database container starts for the first time

CREATE TABLE IF NOT EXISTS expenses (
    id SERIAL PRIMARY KEY,
    item VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL CHECK (amount >= 0),
    category VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category);
CREATE INDEX IF NOT EXISTS idx_expenses_created_at ON expenses(created_at);

-- Insert some sample data for testing (optional)
INSERT INTO expenses (item, amount, category, date) VALUES
    ('Coffee', 4.50, 'Food', '2026-01-31'),
    ('Bus fare', 2.75, 'Transport', '2026-01-31'),
    ('Lunch', 12.00, 'Food', '2026-01-30'),
    ('Movie ticket', 15.00, 'Entertainment', '2026-01-29'),
    ('Grocery', 45.30, 'Food', '2026-01-28')
ON CONFLICT DO NOTHING;
