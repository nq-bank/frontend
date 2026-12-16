import { useEffect, useRef } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  Typography,
} from "@mui/material";
import {
  TrendingUp as TrendIcon,
  Lock as LockIcon,
  Send as SendIcon,
  Shield as ShieldIcon,
  RocketLaunch as RocketIcon,
  Dashboard as DashIcon,
  Person as PersonIcon,
  ArrowForward as ArrowIcon,
} from "@mui/icons-material";
import AOS from "aos";
import "aos/dist/aos.css";

const COLORS = {
  bg: "#03050b",
  accent: "#00f3ff",
  accent2: "#bc13fe",
  glow: "rgba(0, 243, 255, 0.35)",
  text: "#ffffff",
  muted: "#94a3b8",
};

type Point = { x: number; y: number; vx: number; vy: number };

/* ---------- Canvas-сеть (ручная анимация, без Three.js) ---------- */
function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      canvas.style.width = `${canvas.clientWidth}px`;
      canvas.style.height = `${canvas.clientHeight}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const cols = Math.max(6, Math.floor(canvas.clientWidth / 110));
    const rows = Math.max(4, Math.floor(canvas.clientHeight / 110));
    const points: Point[] = [];
    const spacingX = canvas.clientWidth / cols;
    const spacingY = canvas.clientHeight / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        points.push({
          x: c * spacingX + (Math.random() - 0.5) * 40,
          y: r * spacingY + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        });
      }
    }

    let mouse = { x: -1000, y: -1000 };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * dpr;
      mouse.y = (e.clientY - rect.top) * dpr;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      mouse.x = (t.clientX - rect.left) * dpr;
      mouse.y = (t.clientY - rect.top) * dpr;
    });

    const draw = () => {
      ctx.fillStyle = "rgba(3, 5, 11, 0.25)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(15, 23, 42, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 0; gx <= canvas.width; gx += 60) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvas.height);
      }
      for (let gy = 0; gy <= canvas.height; gy += 60) {
        ctx.moveTo(0, gy);
        ctx.lineTo(canvas.width, gy);
      }
      ctx.stroke();

      points.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 300) {
          const force = (300 - dist) / 300;
          p.x += (dx / dist) * force * 0.8;
          p.y += (dy / dist) * force * 0.8;
        }
      });

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const alpha = 1 - dist / 150;
            ctx.strokeStyle = `rgba(0, 243, 255, ${alpha * 0.15})`;
            ctx.lineWidth = alpha * 1.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      points.forEach((p) => {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 6);
        grad.addColorStop(0, "#00f3ff");
        grad.addColorStop(1, "rgba(0, 243, 255, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3 + Math.sin(Date.now() / 600 + p.x) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      if (mouse.x > 0 && mouse.y > 0) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
        glow.addColorStop(0, "rgba(0, 243, 255, 0.15)");
        glow.addColorStop(1, "rgba(0, 243, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    />
  );
}

/* ---------- Карточка преимущества ---------- */
function FeatureCard({
  title,
  desc,
  Icon,
  aosDelay = 0,
}: {
  title: string;
  desc: string;
  Icon: any;
  aosDelay?: number;
}) {
  return (
    <Card
      data-aos="fade-up"
      data-aos-duration="800"
      data-aos-delay={String(aosDelay)}
      sx={{
        p: 3,
        borderRadius: 3,
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
        transition: "transform 0.4s ease, border-color 0.4s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          borderColor: "rgba(0, 243, 255, 0.35)",
          boxShadow: "0 24px 60px rgba(0, 243, 255, 0.15)",
        },
      }}
    >
      <Box
        sx={{
          mb: 2,
          display: "inline-flex",
          p: 1.5,
          borderRadius: 2,
          bg: "rgba(0,243,255,0.1)",
          color: "#00f3ff",
        }}
      >
        <Icon sx={{ fontSize: 26 }} />
      </Box>
      <Typography
        variant="h6"
        component="h3"
        sx={{ fontWeight: 700, mb: 1, letterSpacing: -0.5 }}
      >
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, fontSize: 15 }}>
        {desc}
      </Typography>
    </Card>
  );
}

export default function Landing() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-quad", offset: 80 });
  }, []);

  const breakOut = {
    position: "relative",
    left: "50%",
    right: "50%",
    marginLeft: "-50vw",
    marginRight: "-50vw",
    width: "100vw",
    minHeight: "100svh",
    background: COLORS.bg,
    color: COLORS.text,
    overflowX: "hidden",
  };

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    background: "rgba(3,5,11,0.8)",
    borderBottom: "1px solid rgba(0,243,255,0.15)",
    padding: "14px 40px",
  };

  return (
    <Box sx={breakOut}>
      {/* Navbar */}
      <Box sx={navStyle}>
        <Container sx={{ maxWidth: "1200px", display: "flex", alignItems: "center", gap: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: -1,
              background: "linear-gradient(90deg, #00f3ff, #bc13fe)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              cursor: "pointer",
            }}
            component="a"
            href="/"
          >
            <Box sx={{ p: 0.8, borderRadius: 1, bg: "#00f3ff", color: "#03050b" }}>
              <DashIcon sx={{ fontSize: 22 }} />
            </Box>
            NQ<span style={{ color: "#00f3ff" }}>Bank</span>
          </Box>
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, gap: 2.5, ml: 4 }}>
            <Box
              component="a"
              href="#features"
              sx={{ color: COLORS.muted, textDecoration: "none", fontSize: 14, "&:hover": { color: COLORS.accent } }}
            >
              Преимущества
            </Box>
            <Box
              component="a"
              href="#products"
              sx={{ color: COLORS.muted, textDecoration: "none", fontSize: 14, "&:hover": { color: COLORS.accent } }}
            >
              Продукты
            </Box>
            <Box
              component="a"
              href="#how"
              sx={{ color: COLORS.muted, textDecoration: "none", fontSize: 14, "&:hover": { color: COLORS.accent } }}
            >
              Как это работает
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              sx={{
                borderColor: "rgba(255,255,255,0.15)",
                color: COLORS.text,
                fontWeight: 600,
                "&:hover": { borderColor: COLORS.accent, color: COLORS.accent, background: "rgba(0,243,255,0.08)" },
              }}
            >
              Войти
            </Button>
            <Button
              size="small"
              sx={{
                background: "linear-gradient(90deg, #00f3ff, #bc13fe)",
                color: "#03050b",
                fontWeight: 700,
                borderRadius: 2,
                textTransform: "none",
                boxShadow: "0 10px 24px rgba(0,243,255,0.3)",
                "&:hover": { transform: "scale(1.03)" },
              }}
              startIcon={<ArrowIcon sx={{ fontSize: 18 }} />}
            >
              Открыть счёт
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Hero */}
      <Box
        component="section"
        sx={{
          position: "relative",
          height: "100svh",
          minHeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          paddingTop: 70,
        }}
        data-aos="fade"
      >
        <NetworkCanvas />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            background: `
              radial-gradient(600px circle at 20% 30%, rgba(56, 189, 248, 0.12)),
              radial-gradient(500px circle at 80% 60%, rgba(188, 19, 254, 0.1)),
              radial-gradient(400px circle at 50% 20%, rgba(0, 243, 255, 0.06))
            `,
            pointerEvents: "none",
          }}
        />
        <Container sx={{ maxWidth: 900, position: "relative", zIndex: 10, textAlign: "center", px: 3 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mb: 2.5,
              px: 1.5,
              py: 0.75,
              borderRadius: 3,
              bg: "rgba(0,243,255,0.08)",
              border: "1px solid rgba(0,243,255,0.2)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", bg: "#00f3ff", boxShadow: "0 0 12px #00f3ff" }} />
            <Typography
              variant="overline"
              component="span"
              sx={{ fontWeight: 700, letterSpacing: "0.2em", color: "#00f3ff" }}
            >
              Банк будущего уже здесь
            </Typography>
          </Box>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: "2.6rem", md: "4.2rem" },
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: -1.5,
              mb: 3,
              background: "linear-gradient(135deg, #fff 40%, #00f3ff 60%, #bc13fe 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
          >
            Деньги без сценариев
          </Typography>
          <Typography
            variant="body1"
            component="p"
            sx={{
              fontSize: { xs: "1.15rem", md: "1.35rem" },
              lineHeight: 1.75,
              color: COLORS.muted,
              mb: 4,
              maxWidth: 640,
              mx: "auto",
            }}
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="200"
          >
            Ноль звёздочек, ноль приставок, ноль сценариев выхода. Карты, переводы и ставки —
            ровно столько, сколько написано на экране. Присоединяйся к банку, который движет
            деньги быстрее, чем успеваешь кликнуть.
          </Typography>
          <Box
            sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap" }}
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="300"
          >
            <Button
              size="large"
              sx={{
                background: "linear-gradient(90deg, #00f3ff, #bc13fe)",
                color: "#03050b",
                fontWeight: 700,
                borderRadius: 2,
                textTransform: "none",
                px: 4,
                py: 1.5,
                boxShadow: "0 16px 32px rgba(0,243,255,0.35)",
                "&:hover": { transform: "scale(1.02)", boxShadow: "0 20px 40px rgba(0,243,255,0.5)" },
              }}
              startIcon={<RocketIcon sx={{ fontSize: 22 }} />}
            >
              Открыть счёт бесплатно
            </Button>
            <Button
              size="large"
              variant="outlined"
              sx={{
                borderColor: "rgba(255,255,255,0.15)",
                color: COLORS.text,
                fontWeight: 600,
                borderRadius: 2,
                textTransform: "none",
                px: 4,
                py: 1.5,
                "&:hover": { borderColor: COLORS.accent, color: COLORS.accent, background: "rgba(0,243,255,0.08)" },
              }}
            >
              Подробнее о тарифах
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Stats */}
      <Box
        component="section"
        sx={{
          position: "relative",
          py: 10,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Container sx={{ maxWidth: 1100, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 3, px: 3 }}>
          {[0, 1, 2, 3].map((i) => (
            <Box
              key={i}
              sx={{ flex: 1, minWidth: 200, textAlign: "center" }}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={String(i * 100)}
            >
              <Typography
                variant="h2"
                component="h2"
                sx={{ fontWeight: 800, color: "primary", letterSpacing: -1 }}
              >
                {i === 0 ? "0%" : i === 1 ? "0" : i === 2 ? "3%" : "24/7"}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontSize: 14 }}>
                {i === 0 ? "скрытых условий" : i === 1 ? "₽ за перевод в любой банк" : i === 2 ? "кэшбэка на покупки" : "поддержка"}
              </Typography>
            </Box>
          ))}
        </Container>
      </Box>

      {/* Features */}
      <Box component="section" id="features" sx={{ py: 14, position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: -80,
            left: "50%",
            transform: "translateX(-50%)",
            width: 400,
            height: 400,
            borderRadius: "50%",
            bg: "radial-gradient(circle, rgba(0,243,255,0.12) 0%, rgba(3,5,11,0) 70%)",
            pointerEvents: "none",
          }}
        />
        <Container sx={{ maxWidth: 1100, px: 3, position: "relative", zIndex: 5 }}>
          <Box sx={{ textAlign: "center", mb: 8 }} data-aos="fade-up">
            <Typography variant="overline" component="span" sx={{ color: "#00f3ff", fontWeight: 700, mb: 1, letterSpacing: "0.15em" }}>
              Почему NQ
            </Typography>
            <Typography variant="h3" component="h3" sx={{ fontWeight: 800, letterSpacing: -1, mb: 1 }}>
              Банк без <span style={{ color: "#00f3ff" }}>звёздочек</span>
            </Typography>
            <Typography variant="body1" component="p" color="text.secondary" sx={{ maxWidth: 560, mx: "auto", lineHeight: 1.7 }}>
              Мы не пишем «кэшбэк до 20 % (при условии, что…)». Всё, что на экране — работает.
              Честно, быстро и без букв мелким шрифтом.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {[
              {
                title: "Ноль сценариев",
                desc: "Все условия — на одном экране. Никаких «до», «при условии» и скрытых галочек.",
                Icon: TrendIcon,
              },
              {
                title: "Мгновенные переводы",
                desc: "Деньги в любой банк страны за секунды и без комиссии — без очередей и задержек.",
                Icon: SendIcon,
              },
              {
                title: "Кэшбэк без фантазий",
                desc: "До 3 % на покупки. Ограничения указаны в приложении, а не в мелком шрифте.",
                Icon: TrendIcon,
              },
              {
                title: "Безопасность как процесс",
                desc: "Биометрия, 2FA и уведомления о каждой транзакции в реальном времени.",
                Icon: LockIcon,
              },
              {
                title: "Поддержка 24/7",
                desc: "Человек, а не скрипт. Оператор отвечает за минуту и говорит по существу.",
                Icon: PersonIcon,
              },
              {
                title: "Продукты, которые растут",
                desc: "Новые функции запускаются и дорабатываются, а не умирают в бэклоге.",
                Icon: ShieldIcon,
              },
            ].map((f, i) => (
              <FeatureCard key={i} {...f} aosDelay={i * 80} />
            ))}
          </Box>
        </Container>
      </Box>

      {/* Products */}
      <Box component="section" id="products" sx={{ py: 14, bg: "rgba(15,20,38,0.3)" }}>
        <Container sx={{ maxWidth: 1100, px: 3 }}>
          <Box sx={{ textAlign: "center", mb: 8 }} data-aos="fade-up">
            <Typography variant="overline" component="span" sx={{ color: "#bc13fe", fontWeight: 700, mb: 1, letterSpacing: "0.15em" }}>
              Продукты
            </Typography>
            <Typography variant="h3" component="h3" sx={{ fontWeight: 800, letterSpacing: -1, mb: 1 }}>
              Три вещи,<br /> которые ты реально используешь
            </Typography>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 3 }}>
            {[
              {
                chip: "Дебет",
                title: "NQ Card",
                desc: "Простые деньги без мелкого шрифта. Ноль условий, натуральные минусы — только твои средства.",
                color: "#00f3ff",
              },
              {
                chip: "Переводы",
                title: "Send anywhere",
                desc: "Перевод в любой банк за секунды и 0 ₽. Номер, QR или контакт — всё в одном месте.",
                color: "#bc13fe",
              },
              {
                chip: "Заработок",
                title: "Save & Grow",
                desc: "Депозит с прозрачной ставкой. Без «до 25 % (если)», только то, что на экране.",
                color: "#22c55e",
              },
            ].map((p, i) => (
              <Card
                key={i}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={String(i * 80)}
                sx={{
                  p: 3.5,
                  borderRadius: 3,
                  background: "linear-gradient(160deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))",
                  border: `1px solid ${p.color}22`,
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
                  transition: "transform 0.4s ease",
                  "&:hover": { transform: "translateY(-6px)", borderColor: `${p.color}55` },
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 300,
                }}
              >
                <Box sx={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", bg: `radial-gradient(circle, ${p.color}22 0%, transparent 70%)`, pointerEvents: "none" }} />
                <Box sx={{ mb: 2, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: p.color }}>
                  {p.chip}
                </Box>
                <Typography variant="h5" component="h5" sx={{ fontWeight: 800, mb: 1, letterSpacing: -0.5, color: "primary" }}>
                  {p.title}
                </Typography>
                <Typography variant="body2" component="p" color="text.secondary" sx={{ lineHeight: 1.6, mt: 1, flexGrow: 1 }}>
                  {p.desc}
                </Typography>
                <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: p.color,
                      color: p.color,
                      fontWeight: 700,
                      textTransform: "none",
                      borderRadius: 2,
                      "&:hover": { bg: p.color, color: "#03050b" },
                    }}
                    startIcon={<ArrowIcon sx={{ fontSize: 16 }} />}
                  >
                    Подробнее
                  </Button>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* How it works */}
      <Box component="section" id="how" sx={{ py: 14, position: "relative", overflow: "hidden" }}>
        <Container sx={{ maxWidth: 900, px: 3 }}>
          <Box sx={{ textAlign: "center", mb: 8 }} data-aos="fade-up">
            <Typography variant="overline" component="span" sx={{ color: "#00f3ff", fontWeight: 700, mb: 1, letterSpacing: "0.15em" }}>
              Процесс
            </Typography>
            <Typography variant="h3" component="h3" sx={{ fontWeight: 800, letterSpacing: -1, mb: 1 }}>
              От заявки до первого перевода
            </Typography>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2.5 }}>
            {[
              { n: "01", title: "Регистрация", desc: "По номеру телефона и ПИН. Документы — только если нужны." },
              { n: "02", title: "Карта и цифры", desc: "Виртуальная сразу, физическая — по желанию. Всё в приложении." },
              { n: "03", title: "Первый перевод", desc: "Проверка на трёх кликах. Деньги уже в движении." },
            ].map((s, i) => (
              <Box
                key={i}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  transition: "border-color 0.3s ease",
                  "&:hover": { borderColor: "rgba(0,243,255,0.25)" },
                }}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={String(i * 100)}
              >
                <Typography variant="overline" component="span" sx={{ color: "#00f3ff", fontWeight: 800, letterSpacing: "0.2em" }}>
                  {s.n}
                </Typography>
                <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {s.title}
                </Typography>
                <Typography variant="body2" component="p" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {s.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA */}
      <Box component="section" sx={{ py: 16, overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(600px circle at 30% 20%, rgba(0,243,255,0.1), transparent 50%), radial-gradient(500px circle at 70% 80%, rgba(188,19,254,0.08), transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <Container sx={{ maxWidth: 800, px: 3, position: "relative", zIndex: 5, textAlign: "center" }} data-aos="fade-up" data-aos-duration="900">
          <Typography
            variant="h2"
            component="h2"
            sx={{ fontWeight: 800, letterSpacing: -1, mb: 2, background: "linear-gradient(135deg, #fff 40%, #00f3ff 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            Готов двигать деньги?
          </Typography>
          <Typography variant="body1" component="p" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7, maxWidth: 560, mx: "auto" }}>
            Открываешь счёт за минуту. Никаких визитов. Деньги уже в движении — так, как ты хочешь.
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              size="large"
              sx={{
                background: "linear-gradient(90deg, #00f3ff, #bc13fe)",
                color: "#03050b",
                fontWeight: 700,
                borderRadius: 2,
                textTransform: "none",
                px: 5,
                py: 1.75,
                boxShadow: "0 20px 40px rgba(0,243,255,0.4)",
                "&:hover": { transform: "scale(1.03)" },
              }}
              startIcon={<RocketIcon sx={{ fontSize: 24 }} />}
            >
              Открыть счёт бесплатно
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ py: 8, borderTop: "1px solid rgba(255,255,255,0.06)" }} data-aos="fade-up" data-aos-duration="800">
        <Container sx={{ maxWidth: 1100, px: 3, display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", gap: 3, alignItems: "center" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: 800, fontSize: 18, letterSpacing: -1, mb: { xs: 1, md: 0 } }}>
            <Box sx={{ p: 0.6, borderRadius: 1, bg: "#00f3ff", color: "#03050b" }}>
              <DashIcon sx={{ fontSize: 20 }} />
            </Box>
            NQ<span style={{ color: "#00f3ff" }}>Bank</span>
          </Box>
          <Box sx={{ flexGrow: 1, mt: { xs: 1, md: 0 }, textAlign: { xs: "center", md: "right" } }}>
            <Typography variant="caption" component="p" color="text.secondary" sx={{ fontSize: 12 }}>
              NQ Bank — демо-лендинг. Преимущества иллюстративны. Условия могут отличаться.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
