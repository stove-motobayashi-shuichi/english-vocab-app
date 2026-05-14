import express from "express";
import cors from "cors";

import vocabularyRoutes from "./routes/vocabulary.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/vocabularies", vocabularyRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
