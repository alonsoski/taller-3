import { auth, apps, reloads, items } from "@qlik/api";

const host = "https://zgijfvpbdwqe1ug.us.qlikcloud.com";

export async function runQlikExample() {
  console.log("Iniciando flujo...");

  // 1) Autenticación usando el token guardado por <qlik-embed>
  const sessionToken = sessionStorage.getItem("qlik.access_token");

  if (!sessionToken) {
    throw new Error("NO HAY TOKEN. Debes iniciar sesión con <qlik-embed> primero.");
  }

  const connection = auth({
    host,
    authType: "oauth2",
    clientId: "7d5498c19e2f76b127fd61b306529152",
    redirectUri: "http://localhost:5173/oauth-callback.html",
    accessToken: sessionToken,
  });

  // 2) Crear app
  const newApp = await apps.createApp(connection, {
    name: "Demo API App",
  });

  console.log("App creada:", newApp);

  const appId = newApp.attributes.id;

  // 3) Subir CSV
  const csvData = `
Product,Sales
A,10
B,25
C,18
D,30
E,15
`.trim();

  await apps.uploadData(connection, appId, {
    data: csvData,
    format: "csv",
    name: "sales.csv",
  });

  // 4) Script
  const loadScript = `
LOAD
  Product,
  Sales
FROM [lib://datafiles/sales.csv]
(txt, utf8, embedded labels, delimiter is ',', msq);
`;

  await apps.updateScript(connection, appId, loadScript);

  // 5) Reload
  await reloads.reloadApp(connection, appId);

  // 6) Crear gráfico simple
  const chart = await apps.createObject(connection, appId, {
    qInfo: { qType: "bar-chart" },
    qHyperCubeDef: {
      qDimensions: [{ qDef: { qFieldDefs: ["Product"] } }],
      qMeasures: [{ qDef: { qDef: "Sum(Sales)" } }],
      qInitialDataFetch: [{ qWidth: 10, qHeight: 100 }],
    },
  });

  const objectId = chart.qInfo.qId;

  // 7) Crear item para poder embeberlo
  const item = await items.createItem(connection, {
    resourceType: "app.object",
    resourceId: objectId,
    appId,
    name: "Demo Chart",
  });

  return {
    appId,
    objectId,
    itemId: item.id,
  };
}
