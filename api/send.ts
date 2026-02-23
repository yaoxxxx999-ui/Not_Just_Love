import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, email, message } = req.body as {
    name: string;
    email: string;
    message: string;
  };

  if (!name || !email || !message) {
    return res.status(400).json({ error: '请填写所有必填字段' });
  }

  const receiverEmail = process.env.RECEIVER_EMAIL;
  if (!receiverEmail) {
    return res.status(500).json({ error: '服务器配置错误：缺少接收邮箱配置' });
  }

  try {
    await resend.emails.send({
      from: 'Not Just Love <onboarding@resend.dev>',
      to: receiverEmail,
      subject: `[Not Just Love] 新留言来自 ${name}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; margin: 0 auto; padding: 32px; background: #faf7f4; border: 1px solid #e8e0d8;">
          <h2 style="font-family: serif; color: #2a1f1a; margin-bottom: 24px; border-bottom: 1px solid #e8e0d8; padding-bottom: 12px;">
            NOT JUST LOVE — 新留言
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #8c7b6e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; width: 80px;">姓名</td>
              <td style="padding: 8px 0; color: #2a1f1a; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #8c7b6e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em;">邮箱</td>
              <td style="padding: 8px 0; color: #2a1f1a; font-size: 14px;"><a href="mailto:${email}" style="color: #2a1f1a;">${email}</a></td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e8e0d8;">
            <p style="color: #8c7b6e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 12px;">留言内容</p>
            <p style="color: #2a1f1a; font-size: 15px; line-height: 1.8; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 32px; color: #c4b8ae; font-size: 10px; text-transform: uppercase; letter-spacing: 0.2em;">
            Social Backdoor Laboratory
          </p>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: '邮件发送失败，请稍后再试' });
  }
}
