import otpGenerator from "otp-generator";
import nodemailer from "nodemailer";
import fs from "fs";
import inlineCss from "inline-css";

export const mailSender = async (email, otp, otp_type) => {
  let htmlContent = fs.readFileSync("utils/otp_template.html", "utf-8");
  htmlContent = htmlContent.replace("tradingHub_otp", otp);
  htmlContent = htmlContent.replace("tradingHub_otp2", otp);
  const options = {
    url: " ",
  };
  htmlContent = await inlineCss(htmlContent, options);

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
    let result = await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: `Trading Hub - ${otp_type} OTP`,
      html: htmlContent,
    });
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const generateOTP = () => {
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });
  return otp;
};
