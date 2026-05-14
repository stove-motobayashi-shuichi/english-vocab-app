import { Request, Response } from "express";

// 全取得
export const getAllVocabularies = async (req: Request, res: Response) => {
  res.json({ message: "get all vocabularies" });
};

// 作成
export const createVocabulary = async (req: Request, res: Response) => {
  res.json({ message: "create vocabulary" });
};

// IDで取得
export const getVocabularyById = async (req: Request, res: Response) => {
  res.json({ message: "get vocabulary by id" });
};

// IDで更新
export const updateVocabulary = async (req: Request, res: Response) => {
  res.json({ message: "update vocabulary" });
};

// IDで削除
export const deleteVocabulary = async (req: Request, res: Response) => {
  res.json({ message: "delete vocabulary" });
};
