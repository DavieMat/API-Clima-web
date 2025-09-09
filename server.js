import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

const cidades = [
  { nome: "São Paulo", lat: -23.55, lon: -46.63 },
  { nome: "Damasco", lat: 33.51, lon: 36.29 },
  { nome: "Bangladesh", lat: 23.68, lon: 90.35 }
];

async function obterClima(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,windspeed_10m_max&timezone=auto`;
  
  const response = await fetch(url);
  const data = await response.json();

  return {
    temperaturaAtual: data.current_weather.temperature,
    vento: data.current_weather.windspeed,
    temperaturaMax: data.daily.temperature_2m_max[0],
    temperaturaMin: data.daily.temperature_2m_min[0]
  };
}

app.get("/", async (req, res) => {
  let html = "<h1>Clima Atual</h1>";

  for (const cidade of cidades) {
    const clima = await obterClima(cidade.lat, cidade.lon);
    html += `
      <h2>${cidade.nome}</h2>
      <ul>
        <li>Temperatura Atual: ${clima.temperaturaAtual}°C</li>
        <li>Temperatura Máxima: ${clima.temperaturaMax}°C</li>
        <li>Temperatura Mínima: ${clima.temperaturaMin}°C</li>
        <li>Vento: ${clima.vento} km/h</li>
      </ul>
    `;
  }

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
