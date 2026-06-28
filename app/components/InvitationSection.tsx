'use client'

import { motion } from 'framer-motion'

const viewport = { once: false, amount: 0.3 } as const
const ease = 'easeOut' as const

// Hướng fade theo yêu cầu
const fromTop = { opacity: 0, y: -40 }
const fromLeft = { opacity: 0, x: -40 }
const fromBottom = { opacity: 0, y: 40 }
const fromRight = { opacity: 0, x: 60 }
const settled = { opacity: 1, x: 0, y: 0 }

// 2 nhân vật tốt nghiệp ở góc trên (toạ độ % theo ảnh gốc 1353×835)
const CARTOONS = [
  { src: '/cartoon-left.png', pos: { left: '5.76%', top: '4.07%', width: '17.44%' }, phase: 0 },
  { src: '/cartoon-right.png', pos: { left: '77.61%', top: '3.59%', width: '17.96%' }, phase: 1 },
]

// Outer div trượt vào cùng poster; inner img nhún nhảy vô tận (trục y) lệch pha nhau
function CornerCartoons() {
  return (
    <>
      {CARTOONS.map((c) => (
        <motion.div
          key={c.src}
          className="absolute pointer-events-none"
          style={c.pos}
          initial={fromRight}
          whileInView={settled}
          viewport={viewport}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          <motion.img
            src={c.src}
            alt=""
            aria-hidden="true"
            className="block w-full h-auto"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity, delay: c.phase }}
          />
        </motion.div>
      ))}
    </>
  )
}

// Vài ngôi sao lấp lánh rải rác (vị trí cố định để tránh lệch hydrate)
const STARS = [
  { top: '10%', left: '12%', size: 13, dur: 3.0, delay: 0 },
  { top: '18%', left: '34%', size: 9, dur: 3.6, delay: 0.8 },
  { top: '8%', left: '62%', size: 11, dur: 2.6, delay: 1.4 },
  { top: '14%', left: '85%', size: 15, dur: 3.4, delay: 0.4 },
  { top: '38%', left: '6%', size: 16, dur: 2.8, delay: 1.0 },
  { top: '46%', left: '24%', size: 10, dur: 3.8, delay: 2.0 },
  { top: '34%', left: '92%', size: 12, dur: 3.2, delay: 1.7 },
  { top: '58%', left: '15%', size: 11, dur: 2.5, delay: 0.6 },
  { top: '70%', left: '40%', size: 9, dur: 3.5, delay: 1.2 },
  { top: '64%', left: '70%', size: 14, dur: 3.0, delay: 2.2 },
  { top: '82%', left: '10%', size: 12, dur: 3.7, delay: 0.2 },
  { top: '88%', left: '50%', size: 10, dur: 2.9, delay: 1.5 },
  { top: '78%', left: '88%', size: 13, dur: 3.3, delay: 0.9 },
  { top: '50%', left: '55%', size: 8, dur: 2.7, delay: 2.4 },
]

function Sparkle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true"
      style={{ display: 'block', filter: 'drop-shadow(0 0 2px rgba(201,168,76,0.5))' }}>
      <path
        d="M50 0 C55 35 65 45 100 50 C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0 Z"
        fill="#E2B948"
      />
    </svg>
  )
}

function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      {STARS.map((s, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: s.top,
            left: s.left,
            animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        >
          <Sparkle size={s.size} />
        </span>
      ))}
    </div>
  )
}

export default function InvitationSection() {
  return (
    <section
      id="invitation"
      className="relative w-full flex items-center justify-center overflow-hidden py-14 md:py-0"
      style={{ background: '#F5F5DC' }}
    >
      {/* Dây hoa trang trí mép trái — lắc lư nhẹ như gió thổi */}
      <motion.img
        src="/day-hoa-remove.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-0 h-full w-[30px] sm:w-[44px] md:w-auto object-cover object-left"
        style={{ transformOrigin: 'top center' }}
        animate={{ rotate: [-1, 1, -1] }}
        transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
      />
      {/* Dây hoa trang trí mép phải (lật ngang cho đối xứng) — lắc lư nhẹ */}
      <motion.img
        src="/day-hoa-remove.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-full w-[30px] sm:w-[44px] md:w-auto object-cover object-right"
        style={{ transformOrigin: 'top center', scaleX: -1 }}
        animate={{ rotate: [-1, 1, -1] }}
        transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Ngôi sao lấp lánh rải rác tạo cảm giác lung linh */}
      <Sparkles />

      {/* ====== DESKTOP / TABLET: poster gốc (ảnh nền + text overlay) ====== */}
      <div className="relative z-10 max-w-full hidden md:block">
        {/* Ảnh nhóm bạn (đã xoá 2 nhân vật góc) — fade in từ phải sang, delay 0.5s */}
        <motion.img
          src="/khongtext-clean.png"
          alt="Chào mừng đến với trạm tốt nghiệp"
          className="block w-auto h-auto max-w-full max-h-screen object-contain"
          initial={fromRight}
          whileInView={settled}
          viewport={viewport}
          transition={{ duration: 1, ease, delay: 0.5 }}
        />

        {/* 2 nhân vật tốt nghiệp góc trên — nhún nhảy lệch pha */}
        <CornerCartoons />

        {/* Lớp text overlay — inset-0 nên bề rộng = bề rộng ảnh; cqw bám theo bề rộng này */}
        <div
          className="absolute inset-0"
          style={{ containerType: 'inline-size' }}
        >
          {/* Tiêu đề — trên cùng, căn giữa. Div ngoài giữ vị trí, motion con chạy animation */}
          <div
            style={{
              position: 'absolute',
              top: '17%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '74%',
              textAlign: 'center',
            }}
          >
            {/* fade in từ trên xuống */}
            <motion.h2
              initial={fromTop}
              whileInView={settled}
              viewport={viewport}
              transition={{ duration: 1, ease }}
              style={{
                margin: 0,
                fontFamily: 'var(--font-cormorant), serif',
                fontWeight: 600,
                color: '#1f2657',
                fontSize: '2.75cqw',
                letterSpacing: '0.08em',
                lineHeight: 1.15,
              }}
            >
              CHÀO MỪNG ĐẾN VỚI TRẠM TỐT NGHIỆP!
            </motion.h2>
          </div>

          {/* Cột trái: tên + đoạn mô tả, căn giữa trong nửa trái */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: '40%',
              width: '53%',
              padding: '0 4%',
              textAlign: 'center',
            }}
          >
            {/* Tên — fade in từ trái sang, có ánh kim lướt qua */}
            <motion.p
              className="gold-shine"
              initial={fromLeft}
              whileInView={settled}
              viewport={viewport}
              transition={{ duration: 1, ease }}
              style={{
                margin: 0,
                fontFamily: 'var(--font-great-vibes), cursive',
                fontWeight: 400,
                fontSize: '6.5cqw',
                lineHeight: 1.35,
                paddingBottom: '0.18em',
              }}
            >
              Đặng Thu Hồng
            </motion.p>

            {/* Đoạn mô tả — fade in từ dưới lên, delay 0.3s */}
            <motion.p
              initial={fromBottom}
              whileInView={settled}
              viewport={viewport}
              transition={{ duration: 1, ease, delay: 0.3 }}
              style={{
                margin: '6% 0 0',
                fontFamily: 'var(--font-lora), serif',
                color: '#2c2c3a',
                fontSize: '1.6cqw',
                lineHeight: 1.75,
              }}
            >
              Đôi khi hơi &quot;ngơ&quot; một chút, thường xuyên
              &quot;overthinking&quot; một tẹo... nhưng đằng sau đó lại là một cô
              nương vô cùng ấm áp và chứa đựng hàng tá điều tuyệt vời. Cùng nhìn
              lại hành trình thanh xuân rực rỡ của Hồng nhé! 💖
            </motion.p>
          </div>
        </div>
      </div>

      {/* ====== MOBILE: bố cục xếp dọc, chữ đọc rõ ====== */}
      <div className="relative z-10 md:hidden w-full flex flex-col items-center text-center px-12">
        {/* Tiêu đề — fade in từ trên xuống */}
        <motion.h2
          initial={fromTop}
          whileInView={settled}
          viewport={viewport}
          transition={{ duration: 1, ease }}
          style={{
            margin: 0,
            fontFamily: 'var(--font-cormorant), serif',
            fontWeight: 600,
            color: '#1f2657',
            fontSize: 'clamp(1.05rem, 5.2vw, 1.5rem)',
            letterSpacing: '0.06em',
            lineHeight: 1.25,
          }}
        >
          CHÀO MỪNG ĐẾN VỚI TRẠM TỐT NGHIỆP!
        </motion.h2>

        {/* Ảnh nhóm bạn — fade in từ phải sang, delay 0.5s + 2 nhân vật nhún nhảy */}
        <div className="relative w-full my-5">
          <motion.img
            src="/khongtext-clean.png"
            alt="Chào mừng đến với trạm tốt nghiệp"
            className="block w-full h-auto max-w-full"
            initial={fromRight}
            whileInView={settled}
            viewport={viewport}
            transition={{ duration: 1, ease, delay: 0.5 }}
          />
          <CornerCartoons />
        </div>

        {/* Tên — fade in từ trái sang, có ánh kim lướt qua */}
        <motion.p
          className="gold-shine"
          initial={fromLeft}
          whileInView={settled}
          viewport={viewport}
          transition={{ duration: 1, ease }}
          style={{
            margin: 0,
            fontFamily: 'var(--font-great-vibes), cursive',
            fontWeight: 400,
            fontSize: 'clamp(2.6rem, 14vw, 3.6rem)',
            lineHeight: 1.35,
            paddingBottom: '0.18em',
          }}
        >
          Đặng Thu Hồng
        </motion.p>

        <div
          className="my-4"
          style={{ width: 64, height: 1, background: 'linear-gradient(90deg, transparent, #a9802f, transparent)' }}
        />

        {/* Đoạn mô tả — fade in từ dưới lên, delay 0.3s */}
        <motion.p
          initial={fromBottom}
          whileInView={settled}
          viewport={viewport}
          transition={{ duration: 1, ease, delay: 0.3 }}
          style={{
            margin: 0,
            maxWidth: '34rem',
            fontFamily: 'var(--font-lora), serif',
            color: '#2c2c3a',
            fontSize: 'clamp(0.9rem, 3.9vw, 1.05rem)',
            lineHeight: 1.7,
          }}
        >
          Đôi khi hơi &quot;ngơ&quot; một chút, thường xuyên
          &quot;overthinking&quot; một tẹo... nhưng đằng sau đó lại là một cô
          nương vô cùng ấm áp và chứa đựng hàng tá điều tuyệt vời. Cùng nhìn
          lại hành trình thanh xuân rực rỡ của Hồng nhé! 💖
        </motion.p>
      </div>
    </section>
  )
}
