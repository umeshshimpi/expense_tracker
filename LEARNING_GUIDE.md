# Python Expense Tracker - Learning Guide

## Overview
This project will teach you Python fundamentals by building a personal expense tracker step by step.

---

## Step 1: Variables, Data Types, and Input/Output

### What You'll Learn:
- **Variables**: Storing data in named containers
- **Data Types**: strings (text), floats (decimal numbers)
- **Input/Output**: Getting user input and displaying information
- **String Formatting**: Using f-strings to display formatted text

### Key Concepts:

1. **Variables** - Store data with a name:
   ```python
   name = "John"
   age = 25
   ```

2. **Data Types**:
   - `str` (string): Text like "Coffee"
   - `float`: Decimal numbers like 4.50
   - `int`: Whole numbers like 5

3. **Input/Output**:
   - `input()`: Gets text from the user
   - `print()`: Displays text to the screen

4. **Type Conversion**:
   ```python
   text = "3.14"
   number = float(text)  # Converts string to float
   ```

5. **F-strings** (formatted strings):
   ```python
   name = "Coffee"
   price = 4.50
   print(f"Item: {name}, Price: ${price:.2f}")
   # Output: Item: Coffee, Price: $4.50
   ```

### Try It:
```bash
python expense_tracker.py
```

### Exercise:
- Modify the program to also ask for the date of the expense
- Add a category field (like "Food", "Transport", etc.)

---

## Coming Next:
- Step 2: Lists and loops (storing multiple expenses)
- Step 3: Functions (organizing our code)
- Step 4: File I/O (saving expenses to a file)
- Step 5: Data structures (dictionaries for better organization)
- Step 6: Error handling (making the program robust)
