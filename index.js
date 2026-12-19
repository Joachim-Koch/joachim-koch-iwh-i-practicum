const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.HUBSPOT_ACCESS_TOKEN;
const OBJECT_TYPE = '2-75181023';
const OBJECT_URL = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;
const headers = {
  Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
  'Content-Type': 'application/json',
};

// 1. Homepage - list Pets records
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(OBJECT_URL, {
      headers,
      params: { properties: 'name,pet_gender,pet_type' },
    });
    res.render('homepage', {
      title: 'Pets | Integrating With HubSpot I Practicum',
      records: response.data.results || [],
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).send('Error fetching Pets records.');
  }
});

// 2. Form route - render create/update form
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
  });
});

// 3. Form submission - create a new Pets record
app.post('/update-cobj', async (req, res) => {
  const payload = {
    properties: {
      name: req.body.name,
      pet_gender: req.body.pet_gender,
      pet_type: req.body.pet_type,
    },
  };

  try {
    await axios.post(OBJECT_URL, payload, { headers });
    res.redirect('/');
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).send('Error creating Pets record.');
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
