# 🚀 Fully Automated Web Deployment on AWS (IaC & CI/CD)

## DevOps Project Challenge IDJAK134 - Sendy Prismana Nurferian

Proyek ini mendemonstrasikan implementasi penuh **Infrastructure as Code (IaC)** menggunakan **Terraform** untuk menyediakan *resource* di **AWS**, dan mengintegrasikannya dengan **Continuous Integration/Continuous Delivery (CI/CD)** melalui **GitHub Actions**. Tujuannya adalah mengotomatisasi *deployment* aplikasi web statis ke Amazon EC2, menghilangkan kebutuhan akan intervensi manual setelah kode di-*push*.

---

## 💡 Tujuan dan Tantangan Proyek

### Masalah yang Diselesaikan:
Mengotomatisasi proses penyediaan infrastruktur dan *deployment* aplikasi agar cepat, berulang (*repeatable*), dan aman.

### Solusi Teknis:
* **IaC:** Seluruh *resource* AWS (EC2, Security Group, IAM User) dikelola oleh **Terraform**.
* **CI/CD:** **GitHub Actions** di-*trigger* saat *push* untuk secara otomatis mengirimkan pembaruan *file* aplikasi (`hello.html`) ke server EC2 melalui SSH.

---

## 🛠️ Stack Teknologi (Tech Stack)

| Kategori | Teknologi | Peran dalam Proyek |
| :--- | :--- | :--- |
| **Cloud Provider** | **AWS** | Platform Target untuk hosting infrastruktur. |
| **IaC** | **Terraform** | Mengelola dan menyediakan **AWS EC2 Instance**, **Security Group**, dan **IAM User**. |
| **CI/CD** | **GitHub Actions** | Otomasi *deployment* file melalui SSH setelah *commit* kode. |
| **Containerization** | **[N/A, tetapi bisa ditambahkan jika Anda menggunakan Docker]** | *[Hapus baris ini jika Anda tidak menggunakan Docker, atau tambahkan jika Anda menggunakannya]* |
| **Keamanan** | **AWS IAM** | Pengelolaan akses dengan *least privilege* (`AmazonEC2FullAccess`). |

---

## 🗺️ Arsitektur dan Alur Kerja (Workflow)

Proyek ini mengikuti alur **GitOps** dasar dengan dua *pipeline* terpisah:

### A. Alur IaC (Infrastructure as Code)
1.  Kode Terraform (`main.tf`) mendefinisikan infrastruktur (EC2, SG).
2.  Perintah `terraform apply` menyediakan EC2 Instance, termasuk skrip `user_data` untuk menginstal **[Nama Web Server, contoh: Apache/Nginx]**.
3.  Output berupa `instance_public_ip` digunakan untuk akses dan CI/CD.

### B. Alur CI/CD (GitHub Actions)


[Image of CI/CD Pipeline Diagram]

1.  *Commit* baru di-*push* ke *branch* `main`.
2.  **GitHub Actions** ter-triger berdasarkan `.github/workflows/deploy.yml`.
3.  *Pipeline* menggunakan *secrets* (`EC2_SSH_KEY`, `EC2_HOST`) untuk koneksi aman.
4.  Menggunakan **SSH** untuk mentransfer dan me-*deploy* `hello.html` yang diperbarui ke server EC2.

---

## ⚙️ Petunjuk Replikasi & Deployment

### 1. Prasyarat & Persiapan Awal
* **AWS CLI** dan **Terraform** terinstal.
* **IAM User `restart`** dengan *Programmatic Access* dan *policy* `AmazonEC2FullAccess` telah dibuat.
* Konfigurasi AWS CLI profile `restart`:
    ```bash
    aws configure --profile restart
    ```

### 2. Deployment Infrastruktur (Terraform)
Gunakan *profile* `restart` untuk menjalankan perintah:

```bash
# Inisialisasi plugin dan backend
terraform init

# Melihat perubahan yang akan diterapkan
terraform plan

# Menerapkan dan membuat resource AWS
terraform apply

# Mendapatkan Public IP Instance
terraform output instance_public_ip
```
* Catatan: Anda dapat mengakses aplikasi melalui Public IP yang dihasilkan di port 80 (HTTP).*

### 3. Setup CI/CD Secure (GitHub Secrets)
1.  *Buat SSH Keypair lokal* `(ssh-keygen)`.
2.  **Tambahkan Public Key `(key.pub)` ke file `~/.ssh/authorized_keys`  di EC2 Instance.**.
3.  *Buat *GitHub Environment* bernama `AWSRestartDeployer`.*
4.  Tambahkan **Secrets** ke *Environment* tersebut:
    - `EC2_HOST` = Public IP dari `terraform output`.
    - `EC2_SSH_KEY` = Isi dari Private Key Anda.
    - `EC2_USER` = `ec2-user`.
  
### 4. Uji CI/CD (Auto-Deploy)
Setiap push ke branch `main` akan menjalankan workflow `deploy.yml`.
1.  Ubah konten di `hello.html`.
2.  *Commit dan Push*:
   ```bash
# Inisiasi untuk file yang akan di push
git add .

# Memberikan komentar atau set fetch untuk perubahan di GitHub
git commit -m "Isikan commit anda untuk di Repository GitHub"

# Mengupload perubahan di Repo GitHub
git push origin main
```
4.  Verifikasi di *GitHub Actions* dan cek ulang aplikasi di Public IP EC2 Anda.

### 5. Pemeliharaan dan Penghapusan
1.  Menerapkan perubahan di `user_data`:
   ```bash
terraform taint aws_instance.challenge # Menandai instance untuk dibuat ulang
terraform apply
```
2.  Menghapus Seluruh Resource AWS:
   ```bash
terraform destroy
```

## 🔒 Catatan Keamanan (DevOps Best Practices)
- Keamanan Secret: Semua kredensial (Access Key, Private Key) TIDAK disimpan di repositori dan dikelola melalui AWS CLI Profiles lokal dan GitHub Secrets.
- Security Group: Konfigurasi Security Group saat ini membuka Port 22 (SSH) dan Port 80 (HTTP). Untuk lingkungan produksi, CIDR untuk SSH (Port 22) harus dibatasi hanya pada IP trusted atau bastion host.
- AMI & Architecture: Arsitektur AMI dan instance type telah diverifikasi konsisten (misalnya, x86_64).

Sendy Prismana Nurferian | SendPain11
