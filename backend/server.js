import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/createSession", async (req, res) => {
  try {
    const body = {
      channel: "web",
      amount: 149.00,
      antifraud: {
        clientIp: "127.0.0.1",
        merchantDefineData: {}
      }
    };

    const merchantCode = ""; 
    const accessToken = "";

    const response = await fetch(
      `https://apitestenv.vnforapps.com/api.ecommerce/v2/ecommerce/token/session/${merchantCode}`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      console.error("❌ Error de Izipay:", text);
      return res
        .status(500)
        .json({ error: "Error en la solicitud a Izipay", detalle: text });
    }

    const data = await response.json();
    console.log("✅ Sesión creada correctamente:", data);

    res.json({
      sessionId: data.sessionKey,
      transactionId: "ID_GENERADO_" + Date.now(),
      merchantCode: merchantCode,
      amount: 149.00,
      orderNumber: "ORD-" + Date.now(),
    });
  } catch (error) {
    console.error("💥 Error creando sesión:", error);
    res.status(500).json({ error: "Error creando sesión en el servidor" });
  }
});

app.listen(4000, () =>
  console.log("✅ Servidor backend corriendo en http://localhost:4000")
);
