const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();
const port = 3000;

app.use(express.json());


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


let cities = [
  { id: 1, name: 'Addis Ababa', country: 'Ethiopia', population: 120000000 },
  { id: 2, name: 'Tokyo', country: 'Japan', population: 13960000 },
  { id: 3, name: 'London', country: 'UK', population: 8982000 },
  { id: 4, name: 'Paris', country: 'France', population: 2148000 },
  { id: 5, name: 'Sydney', country: 'Australia', population: 5312000 }
];

let nextId = 6;

/**
 * @swagger
 * components:
 *   schemas:
 *     City:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: Auto-generated ID of the city
 *           example: 1
 *         name:
 *           type: string
 *           description: Name of the city
 *           example: Tokyo
 *         country:
 *           type: string
 *           description: Country where the city is located
 *           example: Japan
 *         population:
 *           type: integer
 *           description: Population of the city
 *           example: 13960000
 *     CityInput:
 *       type: object
 *       required:
 *         - name
 *         - country
 *         - population
 *       properties:
 *         name:
 *           type: string
 *           example: Berlin
 *         country:
 *           type: string
 *           example: Germany
 *         population:
 *           type: integer
 *           example: 3645000
 */

/**
 * @swagger
 * /cities:
 *   get:
 *     summary: Retrieve a list of all cities
 *     tags: [Cities]
 *     responses:
 *       200:
 *         description: A list of cities
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/City'
 */
app.get('/cities', (req, res) => {
  res.status(200).json(cities);
});

/**
 * @swagger
 * /cities/{id}:
 *   get:
 *     summary: Get a city by ID
 *     tags: [Cities]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The city ID
 *     responses:
 *       200:
 *         description: City found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/City'
 *       404:
 *         description: City not found
 */
app.get('/cities/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const city = cities.find(c => c.id === id);
  if (city) {
    res.status(200).json(city);
  } else {
    res.status(404).json({ error: 'City not found' });
  }
});

/**
 * @swagger
 * /cities:
 *   post:
 *     summary: Create a new city
 *     tags: [Cities]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CityInput'
 *     responses:
 *       201:
 *         description: City created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/City'
 *       400:
 *         description: Invalid input
 */
app.post('/cities', (req, res) => {
  const { name, country, population } = req.body;
  if (!name || !country || typeof population !== 'number') {
    return res.status(400).json({
      error: 'Invalid input: name (string), country (string), and population (number) are required'
    });
  }
  const newCity = {
    id: nextId++,
    name,
    country,
    population
  };
  cities.push(newCity);
  res.status(201).json(newCity);
});

/**
 * @swagger
 * /cities/{id}:
 *   put:
 *     summary: Update an existing city (full replacement)
 *     tags: [Cities]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CityInput'
 *     responses:
 *       200:
 *         description: City updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/City'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: City not found
 */
app.put('/cities/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const cityIndex = cities.findIndex(c => c.id === id);
  if (cityIndex === -1) {
    return res.status(404).json({ error: 'City not found' });
  }
  const { name, country, population } = req.body;
  if (!name || !country || typeof population !== 'number') {
    return res.status(400).json({
      error: 'Invalid input: name (string), country (string), and population (number) are required'
    });
  }
  cities[cityIndex] = { id, name, country, population };
  res.status(200).json(cities[cityIndex]);
});

/**
 * @swagger
 * /cities/{id}:
 *   delete:
 *     summary: Delete a city by ID
 *     tags: [Cities]
 *     parameters:
 *       - in: path
 *         name: idnp
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: City deleted successfully (no content)
 *       404:
 *         description: City not found
 */
app.delete('/cities/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const cityIndex = cities.findIndex(c => c.id === id);
  if (cityIndex === -1) {
    return res.status(404).json({ error: 'City not found' });
  }
  cities.splice(cityIndex, 1);
  res.status(204).send();
});

// Start the server
app.listen(port, () => {
  console.log(`City CRUD API is running on http://localhost:${port}`);
  console.log(`Swagger UI available at http://localhost:${port}/api-docs`);
});