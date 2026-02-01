# Personal Expense Tracker 💰

A full-stack expense tracking application built with **Python (Flask)**, **React + TypeScript**, and **PostgreSQL**.

## Features ✨

- ✅ **CRUD Operations**: Create, Read, Update, and Delete expenses
- ✅ **Category Filtering**: Filter expenses by category
- ✅ **Statistics Dashboard**: View spending by category with visual breakdowns
- ✅ **RESTful API**: Clean API design with proper HTTP methods
- ✅ **Type Safety**: Full TypeScript implementation on frontend
- ✅ **Docker Containerized**: Easy setup with Docker Compose
- ✅ **Modern UI**: Responsive design with React components

## Tech Stack 🛠️

### Backend
- **Python 3.12** - Programming language
- **Flask** - Web framework for REST API
- **PostgreSQL** - Relational database
- **psycopg2** - PostgreSQL adapter for Python

### Frontend
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Project Structure 📁

```
expense_tracker/
├── backend/
│   ├── app.py              # Flask REST API
│   ├── database.py         # Database operations
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Backend container
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── api.ts          # API client
│   │   ├── types.ts        # TypeScript types
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── package.json        # Node dependencies
│   ├── tsconfig.json       # TypeScript config
│   └── Dockerfile          # Frontend container
├── docker-compose.yml      # Container orchestration
├── init.sql                # Database initialization
└── README.md               # This file
```

## Getting Started 🚀

### Prerequisites
- Docker and Docker Compose installed
- No other dependencies needed! Everything runs in containers.

### Installation

1. **Clone the repository**
   ```bash
   cd /Users/umesh.shimpi/playground/expense_tracker
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - PostgreSQL database on port `5432`
   - Flask API on port `5000`
   - React frontend on port `3000`

3. **Wait for services to be ready**
   ```bash
   docker-compose ps
   ```

   All services should show as "Up" and healthy.

4. **Access the application**
   - **Frontend**: http://localhost:3000
   - **API**: http://localhost:5000/api
   - **Health Check**: http://localhost:5000/api/health

### Initial Setup

The database comes pre-loaded with sample data. You can start using the app immediately!

## Usage 💻

### Web Interface

1. Open your browser to http://localhost:3000
2. Add a new expense using the form
3. View all expenses in the list below
4. Click **Edit** (✏️) to modify an expense
5. Click **Delete** (🗑️) to remove an expense
6. Use the category filter to view specific categories
7. Check the statistics panel for spending breakdowns

### API Endpoints

#### Health Check
```bash
GET /api/health
```

#### Get All Expenses
```bash
curl http://localhost:5000/api/expenses
```

#### Get Expenses by Category
```bash
curl http://localhost:5000/api/expenses?category=Food
```

#### Create Expense
```bash
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "item": "Coffee",
    "amount": 4.50,
    "category": "Food",
    "date": "2026-01-31"
  }'
```

#### Update Expense
```bash
curl -X PUT http://localhost:5000/api/expenses/1 \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 5.00
  }'
```

#### Delete Expense
```bash
curl -X DELETE http://localhost:5000/api/expenses/1
```

#### Get Statistics
```bash
curl http://localhost:5000/api/expenses/stats
```

## Development 🔧

### Backend Development

1. **Access backend logs**
   ```bash
   docker-compose logs -f backend
   ```

2. **Connect to database**
   ```bash
   docker-compose exec postgres psql -U expense_user -d expense_tracker
   ```

3. **Run SQL queries**
   ```sql
   SELECT * FROM expenses;
   SELECT category, SUM(amount) FROM expenses GROUP BY category;
   ```

### Frontend Development

1. **Access frontend logs**
   ```bash
   docker-compose logs -f frontend
   ```

2. **Install new packages**
   ```bash
   docker-compose exec frontend npm install <package-name>
   ```

3. **Run linter**
   ```bash
   docker-compose exec frontend npm run lint
   ```

### Hot Reload

Both frontend and backend support hot reload:
- **Frontend**: Changes to `.tsx`, `.ts`, `.css` files auto-reload
- **Backend**: Changes to `.py` files auto-reload (Flask debug mode)

## Testing 🧪

### Manual Testing

Use the web interface to test all CRUD operations.

### API Testing

Use the provided curl commands above or tools like Postman.

### Database Testing

```bash
# Connect to database
docker-compose exec postgres psql -U expense_user -d expense_tracker

# Check data
SELECT COUNT(*) FROM expenses;
SELECT * FROM expenses ORDER BY date DESC LIMIT 5;
```

## API Reference 📚

### Expense Object

```typescript
{
  id: number;
  item: string;
  amount: number;
  category: string;
  date: string;          // YYYY-MM-DD
  created_at: string;    // ISO timestamp
}
```

### Categories

- Food
- Transport
- Entertainment
- Shopping
- Bills
- Other

### Response Formats

**Success Response (GET /api/expenses)**
```json
{
  "expenses": [/* array of expenses */],
  "count": 5,
  "total": 78.55
}
```

**Error Response**
```json
{
  "error": "Error message here"
}
```

## Troubleshooting 🔍

### Port Already in Use

If ports 3000, 5000, or 5432 are already in use:

```yaml
# Edit docker-compose.yml and change ports:
ports:
  - "3001:3000"  # Change 3000 to 3001
```

### Database Connection Failed

1. Check if PostgreSQL is healthy:
   ```bash
   docker-compose ps
   ```

2. View database logs:
   ```bash
   docker-compose logs postgres
   ```

### Frontend Can't Connect to Backend

Make sure all services are running:
```bash
docker-compose ps
```

Restart if needed:
```bash
docker-compose restart
```

## Stopping the Application ⏹️

```bash
# Stop all services
docker-compose down

# Stop and remove data
docker-compose down -v
```

## Learning Path 📚

This project demonstrates:

1. **Backend Development**
   - RESTful API design
   - Database operations (CRUD)
   - Error handling
   - Data validation

2. **Frontend Development**
   - React components
   - TypeScript types and interfaces
   - State management
   - API integration
   - Form handling

3. **Full-Stack Integration**
   - Client-server communication
   - CORS configuration
   - API client design

4. **DevOps**
   - Docker containerization
   - Multi-container orchestration
   - Environment configuration

## Future Enhancements 🚀

- [ ] User authentication
- [ ] Budget tracking and alerts
- [ ] Monthly/yearly reports
- [ ] Data visualization (charts)
- [ ] Export to CSV/PDF
- [ ] Receipt image uploads
- [ ] Mobile responsive design improvements
- [ ] Dark mode
- [ ] Unit tests
- [ ] CI/CD pipeline

## License 📄

This project is for educational purposes.

## Contributing 🤝

Feel free to fork and enhance this project!

---

**Built with ❤️ for learning Python and TypeScript**
