import type { NextApiRequest, NextApiResponse } from "next";

type ProfileData = {
  name: string;
  shortName: string;
  studentId: string;
  department: string;
  email: string;
  github: string;
  linkedin: string;
  project: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ProfileData>,
) {
  res.status(200).json({
    name: "Lê Văn Công Nguyên",
    shortName: "Công Nguyên",
    studentId: "24020006",
    department: "Computer Science and Engineering (CSE)",
    email: "nguyendangban0605@gmail.com",
    github: "https://github.com/nguyendangban0605-beep/nguyendangban0605.github.io",
    linkedin: "https://www.linkedin.com/in/nguy%C3%AAn-l%C3%AA-67b667406/?_l=en_US",
    project: "Lab 5 Part 1 - Next.js Pages Router",
  });
}
