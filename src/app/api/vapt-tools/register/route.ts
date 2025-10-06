import { NextRequest, NextResponse } from 'next/server';
import { VAPT_TIERS } from '@/config/vapt-tiers';

// Interface untuk data registrasi
interface RegistrationData {
  name: string;
  email: string;
  password: string;
  company?: string;
  phone?: string;
  selectedTier: string;
}

// Function untuk mengirim email notifikasi ke admin
async function sendAdminNotification(userData: RegistrationData) {
  const tier = VAPT_TIERS.find(t => t.id === userData.selectedTier);
  
  const emailData = {
    to: 'mail@lienka.my.id',
    subject: `[VAPT Tools] Registrasi User Baru - ${userData.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Registrasi User Baru VAPT Tools</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e3a8a, #7c3aed); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0; }
          .footer { background: #1f2937; color: white; padding: 15px; border-radius: 0 0 8px 8px; text-align: center; }
          .info-box { background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #3b82f6; }
          .tier-badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
          .tier-free { background: #f3f4f6; color: #374151; }
          .tier-starter { background: #dbeafe; color: #1d4ed8; }
          .tier-professional { background: #fef3c7; color: #d97706; }
          .tier-enterprise { background: #f3e8ff; color: #7c3aed; }
          .highlight { background: #eff6ff; padding: 2px 6px; border-radius: 4px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">🚀 Registrasi User Baru</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">VAPT Tools - Lienka Security Platform</p>
          </div>
          
          <div class="content">
            <h2 style="color: #1e40af; margin-top: 0;">Detail User Baru</h2>
            
            <div class="info-box">
              <h3 style="margin: 0 0 10px 0; color: #374151;">👤 Informasi Personal</h3>
              <p><strong>Nama:</strong> <span class="highlight">${userData.name}</span></p>
              <p><strong>Email:</strong> <span class="highlight">${userData.email}</span></p>
              ${userData.company ? `<p><strong>Perusahaan:</strong> <span class="highlight">${userData.company}</span></p>` : ''}
              ${userData.phone ? `<p><strong>Telepon:</strong> <span class="highlight">${userData.phone}</span></p>` : ''}
            </div>

            <div class="info-box">
              <h3 style="margin: 0 0 10px 0; color: #374151;">📦 Paket yang Dipilih</h3>
              <p>
                <span class="tier-badge tier-${userData.selectedTier}">${tier?.displayName || userData.selectedTier}</span>
              </p>
              <p><strong>Harga:</strong> ${tier?.price === 0 ? 'Gratis' : `Rp ${tier?.price.toLocaleString('id-ID')}/bulan`}</p>
              <p><strong>Deskripsi:</strong> ${tier?.description}</p>
            </div>

            <div class="info-box">
              <h3 style="margin: 0 0 10px 0; color: #374151;">📊 Fitur yang Didapat</h3>
              <ul style="margin: 0; padding-left: 20px;">
                <li>Scan per bulan: <strong>${tier?.maxScansPerMonth === -1 ? 'Unlimited' : tier?.maxScansPerMonth}</strong></li>
                <li>Target maksimal: <strong>${tier?.maxTargets === -1 ? 'Unlimited' : tier?.maxTargets}</strong></li>
                <li>Format laporan: <strong>${tier?.reportFormats.join(', ')}</strong></li>
                <li>Level support: <strong>${tier?.supportLevel}</strong></li>
              </ul>
            </div>

            <div class="info-box">
              <h3 style="margin: 0 0 10px 0; color: #374151;">🔧 Tools yang Dapat Diakses</h3>
              <ul style="margin: 0; padding-left: 20px;">
                ${tier?.toolsAccess.map(tool => 
                  `<li><strong>${tool.toolName}</strong> (${tool.accessLevel})</li>`
                ).join('') || ''}
              </ul>
            </div>

            <div class="info-box" style="border-left-color: #10b981;">
              <h3 style="margin: 0 0 10px 0; color: #059669;">⏰ Informasi Registrasi</h3>
              <p><strong>Waktu Registrasi:</strong> ${new Date().toLocaleString('id-ID', { 
                timeZone: 'Asia/Jakarta',
                year: 'numeric',
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })} WIB</p>
              <p><strong>IP Address:</strong> [Akan diisi otomatis]</p>
              <p><strong>User Agent:</strong> [Akan diisi otomatis]</p>
            </div>

            ${(tier?.price && tier.price > 0) ? `
            <div class="info-box" style="border-left-color: #f59e0b;">
              <h3 style="margin: 0 0 10px 0; color: #d97706;">💳 Informasi Billing</h3>
              <p><strong>Status Pembayaran:</strong> <span style="color: #dc2626;">Pending</span></p>
              <p><strong>Metode Pembayaran:</strong> Belum dipilih</p>
              <p><strong>Trial Period:</strong> 7 hari gratis</p>
              <p style="font-size: 12px; color: #6b7280; margin-top: 10px;">
                ⚠️ User perlu melakukan setup pembayaran untuk mengaktifkan fitur premium.
              </p>
            </div>
            ` : ''}

            <div style="background: #eff6ff; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <h3 style="margin: 0 0 10px 0; color: #1e40af;">🎯 Action Items</h3>
              <ul style="margin: 0; padding-left: 20px; color: #1e40af;">
                <li>Review dan approve registrasi user</li>
                <li>Setup akses ke VAPT Tools dashboard</li>
                ${(tier?.price && tier.price > 0) ? '<li>Follow up untuk setup pembayaran</li>' : ''}
                <li>Kirim welcome email ke user</li>
                <li>Monitor usage dan aktivitas user</li>
              </ul>
            </div>
          </div>
          
          <div class="footer">
            <p style="margin: 0; font-size: 14px;">
              🔒 <strong>Lienka Security Platform</strong> - VAPT Tools Administration
            </p>
            <p style="margin: 5px 0 0 0; font-size: 12px; opacity: 0.8;">
              Email ini dikirim otomatis dari sistem registrasi VAPT Tools
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    // Simulasi pengiriman email (dalam production, gunakan service seperti SendGrid, Nodemailer, dll)
    console.log('📧 Sending admin notification email to:', emailData.to);
    console.log('📧 Subject:', emailData.subject);
    
    // Dalam production, uncomment dan konfigurasi email service:
    /*
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to send admin notification email');
    }
    */
    
    return { success: true, message: 'Admin notification sent successfully' };
  } catch (error) {
    console.error('❌ Failed to send admin notification:', error);
    return { success: false, error: 'Failed to send admin notification' };
  }
}

// Function untuk mengirim welcome email ke user
async function sendWelcomeEmail(userData: RegistrationData) {
  const tier = VAPT_TIERS.find(t => t.id === userData.selectedTier);
  
  const emailData = {
    to: userData.email,
    subject: `Selamat Datang di VAPT Tools - ${tier?.displayName}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Selamat Datang di VAPT Tools</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e3a8a, #7c3aed); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: white; padding: 30px; border: 1px solid #e2e8f0; }
          .footer { background: #1f2937; color: white; padding: 20px; border-radius: 0 0 8px 8px; text-align: center; }
          .cta-button { display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 10px 0; }
          .feature-list { background: #f8fafc; padding: 20px; border-radius: 6px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 28px;">🎉 Selamat Datang!</h1>
            <p style="margin: 10px 0 0 0; font-size: 18px; opacity: 0.9;">
              Terima kasih telah bergabung dengan VAPT Tools
            </p>
          </div>
          
          <div class="content">
            <h2 style="color: #1e40af;">Halo ${userData.name}!</h2>
            
            <p>Selamat datang di <strong>VAPT Tools</strong> - platform keamanan siber terdepan dari Lienka. Kami sangat senang Anda bergabung dengan kami!</p>
            
            <div class="feature-list">
              <h3 style="margin-top: 0; color: #374151;">🚀 Paket ${tier?.displayName} Anda Sudah Aktif</h3>
              <ul style="margin: 0; padding-left: 20px;">
                <li><strong>${tier?.maxScansPerMonth === -1 ? 'Unlimited' : tier?.maxScansPerMonth}</strong> scan per bulan</li>
                <li><strong>${tier?.maxTargets === -1 ? 'Unlimited' : tier?.maxTargets}</strong> target yang dapat dipindai</li>
                <li>Format laporan: <strong>${tier?.reportFormats.join(', ')}</strong></li>
                <li>Support level: <strong>${tier?.supportLevel}</strong></li>
              </ul>
            </div>

            <h3 style="color: #374151;">🛠️ Tools yang Dapat Anda Gunakan:</h3>
            <ul>
              ${tier?.toolsAccess.map(tool => 
                `<li><strong>${tool.toolName}</strong> - Level ${tool.accessLevel}</li>`
              ).join('') || ''}
            </ul>

            <div style="text-align: center; margin: 30px 0;">
              <a href="/vapt-tools/dashboard" class="cta-button">
                🎯 Masuk ke Dashboard
              </a>
            </div>

            <h3 style="color: #374151;">📚 Langkah Selanjutnya:</h3>
            <ol>
              <li>Login ke dashboard menggunakan email dan password Anda</li>
              <li>Lengkapi profil dan pengaturan akun</li>
              <li>Mulai scan pertama Anda</li>
              <li>Jelajahi fitur-fitur yang tersedia</li>
              ${(tier?.price && tier.price > 0) ? '<li>Setup metode pembayaran untuk melanjutkan setelah trial</li>' : ''}
            </ol>

            ${(tier?.price && tier.price > 0) ? `
            <div style="background: #fef3c7; padding: 15px; border-radius: 6px; border-left: 4px solid #f59e0b; margin: 20px 0;">
              <h4 style="margin: 0 0 10px 0; color: #92400e;">💡 Trial 7 Hari Gratis</h4>
              <p style="margin: 0; color: #92400e;">
                Anda mendapat akses penuh selama 7 hari. Setelah itu, silakan setup pembayaran untuk melanjutkan menggunakan fitur premium.
              </p>
            </div>
            ` : ''}

            <h3 style="color: #374151;">🆘 Butuh Bantuan?</h3>
            <p>Tim support kami siap membantu Anda:</p>
            <ul>
              <li>📧 Email: support@lienka.my.id</li>
              <li>📱 WhatsApp: +62 812 3456 7890</li>
              <li>📖 Dokumentasi: <a href="/docs">docs.lienka.my.id</a></li>
            </ul>
          </div>
          
          <div class="footer">
            <p style="margin: 0; font-size: 16px;">
              <strong>Lienka Security Platform</strong>
            </p>
            <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.8;">
              Melindungi infrastruktur digital Anda dengan teknologi keamanan terdepan
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    console.log('📧 Sending welcome email to:', emailData.to);
    
    // Dalam production, uncomment dan konfigurasi email service
    /*
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailData)
    });
    */
    
    return { success: true, message: 'Welcome email sent successfully' };
  } catch (error) {
    console.error('❌ Failed to send welcome email:', error);
    return { success: false, error: 'Failed to send welcome email' };
  }
}

// POST - Handle registrasi user baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, company, phone, selectedTier }: RegistrationData = body;

    // Validasi input
    if (!name || !email || !password || !selectedTier) {
      return NextResponse.json(
        { error: 'Nama, email, password, dan tier harus diisi' },
        { status: 400 }
      );
    }

    // Validasi tier
    const tier = VAPT_TIERS.find(t => t.id === selectedTier);
    if (!tier) {
      return NextResponse.json(
        { error: 'Tier tidak valid' },
        { status: 400 }
      );
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      );
    }

    // Validasi password
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password minimal 6 karakter' },
        { status: 400 }
      );
    }

    // Simulasi cek email sudah terdaftar
    // Dalam production, cek ke database
    const existingEmails = ['admin@vapt.com', 'demo@vapt.com', 'free@vapt.com', 'starter@vapt.com'];
    if (existingEmails.includes(email)) {
      return NextResponse.json(
        { error: 'Email sudah terdaftar' },
        { status: 409 }
      );
    }

    // Buat user baru
    const newUser = {
      id: `vapt-user-${Date.now()}`,
      name,
      email,
      company: company || '',
      phone: phone || '',
      tier: selectedTier,
      role: 'user',
      status: 'active',
      registeredAt: new Date().toISOString(),
      trialEndDate: (tier.price && tier.price > 0) ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() : null
    };

    // Kirim notifikasi ke admin
    const adminNotification = await sendAdminNotification({
      name, email, password, company, phone, selectedTier
    });

    // Kirim welcome email ke user
    const welcomeEmail = await sendWelcomeEmail({
      name, email, password, company, phone, selectedTier
    });

    // Log registrasi untuk monitoring
    console.log('🎉 New VAPT Tools registration:', {
      userId: newUser.id,
      email: newUser.email,
      tier: newUser.tier,
      timestamp: newUser.registeredAt,
      adminNotification: adminNotification.success,
      welcomeEmail: welcomeEmail.success
    });

    // Response sukses
    return NextResponse.json({
      success: true,
      message: 'Registrasi berhasil',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        tier: newUser.tier,
        trialEndDate: newUser.trialEndDate
      },
      notifications: {
        adminNotification: adminNotification.success,
        welcomeEmail: welcomeEmail.success
      }
    }, { status: 201 });

  } catch (error) {
    console.error('❌ Registration error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat registrasi' },
      { status: 500 }
    );
  }
}