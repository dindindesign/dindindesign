import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Tentang Saya',
  description:
    'Saya Dindin Solehudin, seorang web developer asal Garut yang fokus membuat produk digital berupa template website dengan desain web rapi dan mudah digunakan.',
  alternates: {
    canonical: 'https://dindin.dev/about',
  },
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Saya Dindin. Saya tinggal di Garut, tempat saya merancang masa
            depan.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              Halo, perkenalkan nama saya Dindin Solehudin. Saya lahir dan besar
              di Garut, sebuah kota kecil di Jawa Barat yang tenang dan sejuk,
              dikelilingi pegunungan yang menyimpan banyak cerita. Di sinilah
              tempat saya tumbuh, belajar, bermimpi, dan perlahan membangun masa
              depan — satu baris kode, satu karya, satu website dalam satu
              waktu.
            </p>
            <p>
              Saya lahir di tengah keluarga sederhana. Ibu saya dulunya adalah
              seorang guru ngaji, yang dengan sabar mengajarkan nilai-nilai
              agama dan kebaikan. Ayah saya adalah mantan pedagang yang merantau
              ke kota, dan kini bekerja sebagai buruh petani, mengelola sawah
              milik orang lain dengan sistem bagi hasil. Dari mereka saya
              belajar makna kerja keras, ketekunan, dan hidup dengan hati yang
              lapang.
            </p>
            <p>
              Masa kecil saya dipenuhi suasana desa yang damai, permainan
              sederhana, dan tentu saja tontonan kartun dan anime favorit. Dari
              sanalah imajinasi saya berkembang liar. Saya sering membayangkan
              jadi penemu, menciptakan alat-alat canggih yang bisa membantu
              banyak orang — entah itu untuk mempermudah hidup, menyelesaikan
              masalah, atau sekadar membuat hidup jadi lebih seru.
            </p>
            <p>
              Pertama kali melihat komputer, rasanya seperti ketemu kotak ajaib.
              Kotak yang bisa jadi apa pun: buku, game, ruang belajar, bahkan
              dunia baru yang bisa saya bentuk sendiri.
            </p>
            <p>
              Saya mulai tertarik ngoding dari iseng utak-atik template Blogger,
              meski belum tahu apa itu HTML atau CSS. Tapi rasa penasaran itu
              terus membawa saya melangkah lebih dalam ke dunia teknologi.
            </p>
            <p>
              Saya sempat kuliah di Universitas BSI, jurusan Sistem Informasi
              dengan konsentrasi Pemrograman Web. Tapi sebagian besar kemampuan
              yang saya miliki sekarang saya dapatkan dari proses belajar
              otodidak — mulai dari nonton tutorial, ikut kelas online, sampai
              mengikuti materi dari instruktur seperti Angela Yu.
            </p>
            <p>
              Saat ini saya fokus menggunakan Next.js untuk membangun website
              yang cepat, SEO-friendly, dan scalable. Saya kombinasikan dengan
              Tailwind CSS agar tampilan web tetap konsisten dan responsif.
              Untuk backend, saya menggunakan Supabase — platform open-source
              yang powerful, praktis, dan cocok untuk developer independen
              seperti saya.
            </p>
            <p>
              Walaupun belum bekerja sebagai web developer di perusahaan besar,
              saya sudah banyak terlibat di dunia website. Mulai dari bantu
              bikin website untuk usaha saudara, jadi bagian EDP di perusahaan,
              sampai akhirnya terjun di dunia startup dan kini aktif sebagai
              freelancer.
            </p>
            <p>
              Proyek yang paling berkesan buat saya adalah sebuah platform jual
              beli rumah. Waktu itu saya belum pakai Next.js, tapi belajar
              sendiri stack MERN dari kursus online. Meski hasilnya belum
              sempurna, proyek ini jadi batu loncatan yang bikin saya percaya
              diri sampai sekarang.
            </p>
            <p>
              Impian saya sederhana tapi besar: membangun perusahaan teknologi
              di desa. Saya ingin menciptakan lapangan kerja di kampung halaman
              sendiri, agar pemuda-pemuda desa bisa tetap tinggal dan berkarya
              tanpa harus pindah ke kota. Saya percaya, masa depan bisa dibangun
              dari tempat mana pun — bahkan dari desa kecil yang dikelilingi
              gunung di Garut.
            </p>
            <p>
              Sekarang saya bekerja dari rumah, menyusun kode dan merancang masa
              depan. Target saya dalam 1–5 tahun ke depan adalah punya rumah
              sendiri, membangun perusahaan berbasis teknologi, dan mendirikan
              learning center di desa — tempat orang bisa belajar ngoding,
              berbagi ilmu, dan tumbuh bersama.
            </p>
            <p>
              Di luar dunia ngoding, saya suka main bola, dan punya keinginan
              untuk bertani di lahan sendiri. Buat saya, sukses bukan soal harta
              atau popularitas. Sukses adalah hidup damai, tetap di desa, dan
              bisa memberi manfaat untuk orang banyak.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://x.com/dindindesign" icon={XIcon}>
              Follow on X
            </SocialLink>
            <SocialLink
              href="https://www.instagram.com/dindindesign"
              icon={InstagramIcon}
              className="mt-4"
            >
              Follow on Instagram
            </SocialLink>
            <SocialLink
              href="https://github.com/dindindesign"
              icon={GitHubIcon}
              className="mt-4"
            >
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/dindindesign/"
              icon={LinkedInIcon}
              className="mt-4"
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:mail@dindindesign.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              mail@dindindesign.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
