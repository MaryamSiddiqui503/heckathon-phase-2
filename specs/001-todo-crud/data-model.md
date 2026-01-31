# Data Model: Todo CRUD Operations

## Task Entity

### Fields
- **id**: Integer (Primary Key, Auto-generated)
- **title**: String (Required, Min: 1 char, Max: 255 chars)
- **description**: String (Optional, Max: 1000 chars)
- **completed**: Boolean (Default: False)
- **priority**: Enum (Values: 'low', 'medium', 'high', Default: 'medium')
- **category**: String (Optional, Custom or predefined values: 'Work', 'Home', 'Study')
- **created_at**: DateTime (Auto-generated on creation)
- **updated_at**: DateTime (Auto-generated on update)

### Relationships
- No direct relationships (standalone entity)

### Validation Rules
- Title must be between 1-255 characters
- Description must be under 1000 characters if provided
- Priority must be one of 'low', 'medium', 'high'
- Category must be under 50 characters if provided
- Completed field must be boolean type

### State Transitions
- Active task → Completed task (when toggled to complete)
- Completed task → Active task (when toggled to incomplete)

## API Contract Schema

### POST /tasks
Request Body:
```
{
  "title": "string (required)",
  "description": "string (optional)",
  "priority": "enum ('low', 'medium', 'high') (default: 'medium')",
  "category": "string (optional)"
}
```
Response: 201 Created with full task object

### GET /tasks
Query Parameters:
- search: string (search in title)
- status: enum ('completed', 'active')
- priority: enum ('low', 'medium', 'high')
- category: string
- sort: enum ('date', 'priority', 'alphabetical')

Response: 200 OK with array of task objects

### PUT /tasks/{id}
Request Body:
```
{
  "title": "string (optional)",
  "description": "string (optional)",
  "completed": "boolean (optional)",
  "priority": "enum ('low', 'medium', 'high') (optional)",
  "category": "string (optional)"
}
```
Response: 200 OK with updated task object

### DELETE /tasks/{id}
Response: 204 No Content

### GET /tasks/{id}
Response: 200 OK with single task object