import { transport } from '../config/nodemailer';

type EmailType = {
  name: string;
  email: string;
  token: string;
};

export class AuthEmail {
  static sendConfirmationEmail = async (user: EmailType) => {
    const email = await transport.sendMail({
      from: 'CashAdmin <jmgametal@gmail.com>',
      to: user.email,
      subject: 'CashAdmin - Confirm your account',
      html: `
        <h1>Welcome to CashAdmin, ${user.name}!</h1>
        <p>Thank you for registering. Please confirm your account by clicking the link below:</p>
        <a href="http://localhost:3000/confirm/${user.token}">Confirm Account</a>
        <p>Enter the code: <b>${user.token}</b></p>
        <p>If you did not create an account, please ignore this email.</p>
      `,
    });
    console.log('Mensaje enviado: ', email.messageId);
  };

  static sendPasswordResetToken = async (user: EmailType) => {
    const email = await transport.sendMail({
      from: 'CashAdmin <jmgametal@gmail.com>',
      to: user.email,
      subject: 'CashAdmin - Reset your Password',
      html: `
        <h1>Welcome to CashAdmin, ${user.name}!</h1>
        <p>You have requested to reset your password.:</p>
        <a href="http://localhost:3000/confirm/${user.token}">Reset Password</a>
        <p>Enter the code: <b>${user.token}</b></p>
        <p>If you did not request a password reset, please ignore this email..</p>
      `,
    });
    console.log('Mensaje enviado: ', email.messageId);
  };
}
