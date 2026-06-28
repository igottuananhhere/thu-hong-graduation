export default function InvitationSection() {
  return (
    <section
      id="invitation"
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{ background: '#F5F5DC' }}
    >
      {/* Dây hoa trang trí mép trái */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/day-hoa-trim.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-0 h-full w-auto"
      />
      {/* Dây hoa trang trí mép phải (lật ngang cho đối xứng) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/day-hoa-trim.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-full w-auto"
        style={{ transform: 'scaleX(-1)' }}
      />

      {/* Khối nội dung: ảnh nền + text đè lên. Div này co giãn theo ảnh */}
      <div className="relative z-10 max-w-full">
        {/* Ảnh nền không chữ */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/khongtext.png"
          alt="Chào mừng đến với trạm tốt nghiệp"
          className="block w-auto h-auto max-w-full max-h-screen object-contain"
        />

        {/* Lớp text overlay — inset-0 nên bề rộng = bề rộng ảnh; cqw bám theo bề rộng này */}
        <div
          className="absolute inset-0"
          style={{ containerType: 'inline-size' }}
        >
          {/* Tiêu đề — trên cùng, căn giữa */}
          <h2
            style={{
              position: 'absolute',
              top: '17%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '74%',
              margin: 0,
              textAlign: 'center',
              fontFamily: 'var(--font-cormorant), serif',
              fontWeight: 600,
              color: '#1f2657',
              fontSize: '2.75cqw',
              letterSpacing: '0.08em',
              lineHeight: 1.15,
            }}
          >
            CHÀO MỪNG ĐẾN VỚI TRẠM TỐT NGHIỆP!
          </h2>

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
            {/* Tên — calligraphy Great Vibes, màu gold/đồng */}
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-great-vibes), cursive',
                fontWeight: 400,
                color: '#a9802f',
                fontSize: '6.5cqw',
                lineHeight: 1.05,
                textShadow: '0 1px 2px rgba(0,0,0,0.08)',
              }}
            >
              Đặng Thu Hồng
            </p>

            {/* Đoạn mô tả — Lora, căn giữa */}
            <p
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
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
