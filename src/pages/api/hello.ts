// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  name: string;
  studentId: string;
  description: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {
  res.status(200).json({
    name: "Lê Văn Công Nguyên",
    studentId: "24020006",
    description: "API demo cho Lab 5 Part 1 Next.js Pages Router",
  });
}
