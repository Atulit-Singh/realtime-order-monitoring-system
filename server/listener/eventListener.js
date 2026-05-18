const pool = require("../config/db");

const {
  broadcastUpdate,
} = require("../websocket/websocket");

let lastEventId = 0;

async function initializeLastEventId() {

  try {

    const [rows] = await pool.query(`
      SELECT MAX(event_id) AS maxId
      FROM order_events
    `);

    lastEventId = rows[0].maxId || 0;

    console.log(
      "Starting from event ID:",
      lastEventId
    );

  } catch (error) {

    console.error(
      "Initialization error:",
      error
    );
  }
}

async function checkForNewEvents() {

  try {

    const [rows] = await pool.query(
      `
      SELECT *
      FROM order_events
      WHERE event_id > ?
      ORDER BY event_id ASC
      `,
      [lastEventId]
    );

    for (const event of rows) {

      console.log("New Event:", event);

      broadcastUpdate(event);

      lastEventId = event.event_id;
    }

  } catch (error) {

    console.error(
      "Event listener error:",
      error
    );
  }
}

async function startEventListener() {

  await initializeLastEventId();

  console.log(
    "Realtime event listener started..."
  );

  setInterval(checkForNewEvents, 1000);
}

module.exports = startEventListener;