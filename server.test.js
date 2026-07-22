
const request = require('supertest');
const app = require('./server');

describe('Todo API', () => {
  let createdTodoId;

  it('GET /health returns 200 and ok status', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  it('GET /todos returns empty array initially', async () => {
    const response = await request(app).get('/todos');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual([]);
  });

  it('POST /todos creates a new todo with title', async () => {
    const response = await request(app)
      .post('/todos')
      .send({ title: 'Test Todo' });
    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe('Test Todo');
    expect(response.body.completed).toBe(false);
    createdTodoId = response.body.id;
  });

  it('POST /todos returns 400 without title', async () => {
    const response = await request(app)
      .post('/todos')
      .send({});
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('Title is required');
  });

  it('GET /todos/:id returns todo by id', async () => {
    const response = await request(app).get(`/todos/${createdTodoId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(createdTodoId);
  });

  it('GET /todos/:id returns 404 for non-existent id', async () => {
    const response = await request(app).get('/todos/9999');
    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe('Todo not found');
  });

  it('PUT /todos/:id updates todo', async () => {
    const response = await request(app)
      .put(`/todos/${createdTodoId}`)
      .send({ title: 'Updated Todo', completed: true });
    expect(response.statusCode).toBe(200);
    expect(response.body.title).toBe('Updated Todo');
    expect(response.body.completed).toBe(true);
  });

  it('PUT /todos/:id returns 404 for non-existent id', async () => {
    const response = await request(app)
      .put('/todos/9999')
      .send({ title: 'Nope' });
    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe('Todo not found');
  });

  it('DELETE /todos/:id removes todo', async () => {
    const response = await request(app).delete(`/todos/${createdTodoId}`);
    expect(response.statusCode).toBe(204);
  });

  it('DELETE /todos/:id returns 404 for non-existent id', async () => {
    const response = await request(app).delete('/todos/9999');
    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe('Todo not found');
  });
});

