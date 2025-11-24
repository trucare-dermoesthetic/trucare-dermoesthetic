import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Star,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CalendarDaysIcon,
} from "lucide-react";
import { DEFAULT_WHATSAPP_LINK } from "@/const";
import { Checkbox } from "@/components/ui/checkbox";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [newsletterName, setNewsletterName] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterPhone, setNewsletterPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("https://trucare-be.netlify.app/.netlify/functions/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(response => {
        console.log("response", response.status);
        toast.success("¡Gracias por tu mensaje! Te contactaremos pronto.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      })
      .catch(e => {
        console.log("Error fetch", e);
        toast.error("Hubo un error. Por favor, inténtalo de nuevo más tarde.");
      });
  };

  const handleCalendlyClick = () => {
    window.open(DEFAULT_WHATSAPP_LINK, "_blank");
    // window.open("https://calendly.com/trucare-carla/30min", "_blank");
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newsletterEmail) {
      await fetch(
        "https://trucare-be.netlify.app/.netlify/functions/registerNewsletter",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: newsletterName,
            email: newsletterEmail,
            phone: newsletterPhone,
          }),
        }
      )
        .then(response => {
          console.log("response", response.status);
          toast.success("¡Gracias! Te enviaremos nuestras promociones.");
          setNewsletterName("");
          setNewsletterEmail("");
          setNewsletterPhone("");
        })
        .catch(e => {
          console.log("Error fetch", e);
          toast.error(
            "Hubo un error. Por favor, inténtalo de nuevo más tarde."
          );
        });
    }
  };

  const tratamientosFaciales = [
    {
      nombre: "Valoración Gratuita",
      desc: "Primera toma de contacto sin compromiso en la que revisamos tu caso, tu piel, tus hábitos, necesidades y objetivos estéticos. Te orientamos de forma clara y personalizada sobre los tratamientos y cuidados más adecuados para ti",
    },
    {
      nombre: "Dermoconsulta + Rutina Facial",
      desc: "Evaluación personalizada de tu piel donde analizamos tus necesidades reales y diseñamos una rutina facial completamente a medida. Incluye un PDF detallado con todos los pasos de tu rutina, recomendaciones específicas, suplementación (si fuera necesaria) y un seguimiento para garantizar los mejores resultados",
    },
    {
      nombre: "Peeling Químico",
      desc: "Renovación profunda de la piel que unifica el tono, mejora la textura y aporta luminosidad desde la primera sesión",
    },
    {
      nombre: "Microneedling",
      desc: "Técnica de regeneración que estimula la producción de colágeno, reduce poros visibles y suaviza marcas o cicatrices",
    },
    {
      nombre: "Rellenos con Ácido Hialurónico",
      desc: "Aportan volumen, hidratación y definición de forma natural para armonizar el rostro sin perder expresividad",
    },
    {
      nombre: "Mesoterapia Facial",
      desc: "Microinyecciones de activos específicos que revitalizan, hidratan y mejoran el aspecto de la piel según sus necesidades",
    },
    {
      nombre: "Skinbooster",
      desc: "Hidratación profunda con ácido hialurónico de larga duración que mejora la calidad cutánea y deja un efecto “glow” saludable",
    },
    {
      nombre: "Inductores de Colágeno",
      desc: "Estimulan la producción natural de colágeno para recuperar firmeza, densidad y elasticidad",
    },
    {
      nombre: "Exosomas Faciales",
      desc: "Tratamiento avanzado que potencia la regeneración celular, mejora la textura y aporta un aspecto más rejuvenecido",
    },
    {
      nombre: "Plasmapen",
      desc: "Eliminación precisa de pequeñas lesiones cutáneas como verrugas planas o fibromas, mejorando la uniformidad de la piel",
    },
    {
      nombre: "Hilos Tensores",
      desc: "Efecto lifting inmediato que redefine contornos y mejora la flacidez mediante la estimulación de colágeno",
    },
  ];

  const tratamientosCorporales = [
    {
      nombre: "Mesoterapia Corporal",
      desc: "Ayuda a reducir celulitis, grasa localizada y flacidez mediante principios activos específicos",
    },
    {
      nombre: "Presoterapia",
      desc: "Activa la circulación y favorece el drenaje de líquidos y toxinas, aliviando la sensación de pesadez",
    },
    {
      nombre: "Indiba Corporal",
      desc: "Radiofrecuencia avanzada que regenera y reafirma tejidos, mejorando la calidad y firmeza de la piel",
    },
    {
      nombre: "Intralipoterapia",
      desc: "Tratamiento diseñado para reducir acúmulos localizados de grasa y mejorar el contorno corporal de forma progresiva. Ideal para zonas donde cuesta más eliminar volumen",
    },
  ];

  const tratamientosCapilares = [
    {
      nombre: "Diagnóstico Capilar Gratuito",
      desc: "Valoración inicial con tricoscopio para identificar alteraciones del cuero cabelludo y del folículo",
    },
    {
      nombre: "Abordaje integral de Alopecias",
      desc: "Diseño de un plan personalizado según el tipo de alopecia para frenar la caída y mejorar la salud capilar",
    },
    {
      nombre: "Mesoterapia Capilar",
      desc: "Microinyecciones de vitaminas, aminoácidos y principios activos que nutren directamente el folículo piloso, fortalecen el cabello, reducen la caída y mejoran su densidad y calidad",
    },
    {
      nombre: "Exosomas Capilares",
      desc: "Regeneración avanzada que estimula el folículo y mejora la calidad y crecimiento del cabello",
    },
  ];

  const testimonios = [
    {
      nombre: "Yanira Duque",
      rating: 5,
      texto:
        "Me hice un tratamiento con Carla hace 2 semanas y noto la piel mucho más hidratada y con más brillo. Explica todo con mucha claridad y te asesora para saber qué tratamiento es el más adecuado. Además, me recomendó productos para mi rutina diaria que me están encantando. En las mejores manos. 100% recomendable. Volveré pronto 👏🏻👏🏻👏🏻👏🏻",
    },
    {
      nombre: "Sara González",
      rating: 5,
      texto:
        "Carla es maravillosa, su buen trato y cercanía van a la par que su gran profesionalidad. Asesora con sinceridad, ofreciendo alternativas y soluciones ante cualquier demanda, lo que demuestra su gran preparación y formación. Desde que fui la primera vez a su consulta, no dudé en continuar y confiarle mis cuidados, así que, evidentemente, la recomendaría 100%.",
    },
    {
      nombre: "Pilar Mendez",
      rating: 5,
      texto:
        "Excelente profesional, muy atenta con sus pacientes. Explica con detalle el procedimiento a realizar. Volveré seguro porque además es un encanto de persona.",
    },
  ];

  const faqs = [
    {
      pregunta: "¿Cómo sé qué tratamiento es el mejor para mí?",
      respuesta:
        "En TruCare, tu camino siempre comienza con una valoración dermoestética integral. Analizo tu tipo de piel, historial y tus objetivos específicos para diseñar tu 'TruPlan' personalizado. Lo más importante: esta primera consulta de valoración es totalmente gratuita y sin ningún compromiso. Mi objetivo es asesorarte con la máxima transparencia.",
    },
    {
      pregunta:
        "¿Por qué es necesaria la Valoración Inicial si ya sé lo que quiero?",
      respuesta: `Aunque sepas lo que quieres, la valoración inicial me permite garantizar tu seguridad y la eficacia del tratamiento. Necesito evaluar tu piel, confirmar que el procedimiento es adecuado para ti y asegurarme de que no existen contraindicaciones, optimizando así el resultado final. 
        Si estás conforme con el tratamiento recomendado y quieres realizarlo ese mismo día, lo más probable es que podamos hacerlo, siempre y cuando el tiempo de la cita lo permita.`,
    },
    {
      pregunta: "¿Los tratamientos son dolorosos y cuánto duran?",
      respuesta:
        "La mayoría de mis tratamientos son bien tolerados. Utilizo tecnología avanzada y técnicas para minimizar cualquier molestia. La duración de las sesiones varía, pero una sesión típica suele ser de 30 a 60 minutos. Te lo especificaré con detalle durante tu valoración inicial.",
    },
    {
      pregunta: "¿Cuánto tiempo se tarda en ver resultados?",
      respuesta: `Depende mucho del tipo de tratamiento: 

        • Resultados Inmediatos: En procedimientos como los rellenos con ácido hialurónico, el cambio es visible al momento. No obstante, el resultado final se aprecia mejor a partir de los 7 días, una vez que la inflamación desaparece y el producto se ha asentado. Tendremos una revisión a los 15 días para evaluar el resultado y realizar pequeñas correcciones si fuera necesario.
        • Resultados Progresivos: Otros tratamientos, como los peelings, microneedling, indiba…requieren de varias sesiones para ser efectivos.

        Te informaré de los tiempos de espera y la frecuencia de las sesiones durante la valoración. Por eso, la constancia y el seguimiento son clave para garantizar el éxito.`,
    },
    {
      pregunta:
        "¿Tienen algún efecto secundario o necesito tiempo de recuperación?",
      respuesta:
        "Todo depende del tipo de procedimiento y de cada persona. Entre los efectos secundarios más habituales y temporales se encuentran el enrojecimiento, la inflamación leve o la posible aparición de pequeños hematomas. En tu valoración te especificaré los efectos esperados para tu tratamiento, el protocolo de cuidados post-sesión y el tiempo de recuperación que podrías necesitar.",
    },
    {
      pregunta: "¿Cómo puedo solicitar o reservar una cita?",
      respuesta:
        "Reservar tu cita es muy sencillo. Puedes contactarme enviando un WhatsApp al 614 518 135 o utilizando el formulario de contacto que encontrarás justo debajo en la web. Te responderé lo antes posible para confirmar tu día y hora.",
    },
    {
      pregunta: "¿Cómo sé cuáles son los cuidados posteriores al tratamiento?",
      respuesta:
        "En el momento de la consulta, te explicaré detalladamente los cuidados post-tratamiento y podrás preguntarme cualquier duda. Además, para que puedas leerlo con calma en casa, te enviaré un PDF que contiene todas las indicaciones pre y post-tratamiento a seguir.",
    },
  ];

  const promociones = [
    {
      titulo: "Valoración gratuita",
      descripcion:
        "Valoración completa, análisis de la piel / cuero cabelludo o afección corporal y plan de tratamiento personalizado sin costo.",
      descuento: "Gratis",
      buttonFunc: () => {
        // link valoracion gratuita
        window.open("https://wa.link/jced33", "_blank");
      },
    },
    {
      titulo: "✨ Pack Glow : peeling químico + mesoterapia con vitaminas",
      descripcion:
        "¡Tu rostro listo para brillar en estas fiestas! El tratamiento ideal para las fiestas. Combina Peeling químico (renovación y textura) y Mesoterapia facial con vitaminas (luminosidad e hidratación profunda). Consigue una piel fresca, uniforme y con efecto flash, lista para lucir tu mejor maquillaje.",
      descuento: "Antes: 185€, Ahora : 145€",
      buttonText: "Solicita tu cita aquí",
      buttonFunc: () => {
        window.open("https://wa.link/jced33", "_blank");
      },
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center pt-20"
        style={{
          backgroundImage: "url('/images/spa-treatment.jpg')",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/60"></div>
        <div className="container relative z-10 text-center text-background py-20">
          <img
            src="/images/trucare-logo.png"
            alt="TruCare Dermoestética"
            className="h-20 md:h-28 w-auto mx-auto mb-8 filter brightness-0 invert"
          />
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 leading-tight">
            Enfermería <span className="font-semibold">Dermoestética</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light opacity-95">
            Estética avanzada para transformar y cuidar tu piel desde el
            interior, con resultados que se sienten por dentro y se notan por
            fuera.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6 rounded-sm font-medium"
              onClick={handleCalendlyClick}
            >
              Pedir cita
              <CalendarDaysIcon className="h-4 w-4 flex-shrink-0" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/10 text-background border-background hover:bg-background hover:text-foreground text-lg px-8 py-6 rounded-sm font-medium"
              onClick={() =>
                document
                  .getElementById("tratamientos")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Nuestros tratamientos
            </Button>
          </div>
        </div>
      </section>

      {/* Sobre Mí - Manifiesto */}
      <section id="sobre-mi" className="py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Foto */}
            <div className="order-2 md:order-1">
              <div className="relative h-[600px] rounded-sm overflow-hidden shadow-lg">
                <img
                  src="/images/carla-profile.jpg"
                  alt="Carla - Enfermera Dermoestética"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-8 text-foreground">
                Sobre <span className="font-semibold">Mí</span>
              </h2>

              <div className="space-y-6 mb-8">
                <p className="text-foreground/90 leading-relaxed font-light">
                  Soy Carla Trujillo, enfermera dermoestética y estoy aquí para
                  acompañarte en un proceso de cuidado que va mucho más allá de
                  la piel. Me apasiona ayudarte a sentirte bien contigo misma, a
                  reconciliarte con tu reflejo y a vivir tu belleza de una forma
                  auténtica y tranquila.
                </p>

                <p className="text-foreground/90 leading-relaxed font-light">
                  Trabajo desde un enfoque integrador en el que mezclo ciencia,
                  estética y mucha pasión por lo que hago. Para mí, cada piel es
                  única y merece un plan pensado con atención, sensibilidad y
                  criterio. Creo en los tratamientos seguros, en los resultados
                  naturales y en la importancia de respetar la armonía de cada
                  rostro.
                </p>

                <p className="text-foreground/90 leading-relaxed font-light">
                  A la vez que te cuido, te acompaño: escucho tu historia,
                  entiendo tus necesidades y te guío con claridad para que nunca
                  te sientas sola en el proceso. TruCare es mi manera de unir lo
                  que sé, lo que creo y lo que siento: un espacio donde la piel
                  se trata con ciencia, pero también con corazón.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promociones Activas */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-foreground">
              Promociones <span className="font-semibold">Activas</span>
            </h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto font-light">
              Aprovecha nuestras ofertas especiales y comienza tu transformación
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {promociones.map((promo, index) => (
              <Card
                key={index}
                className="border border-border hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="h-2 bg-accent"></div>
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-accent mb-4">
                    {promo.descuento}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {promo.titulo}
                  </h3>
                  <p className="text-foreground/80 mb-6 font-light">
                    {promo.descripcion}
                  </p>
                  <Button
                    onClick={
                      promo.buttonFunc ? promo.buttonFunc : handleCalendlyClick
                    }
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm font-medium"
                  >
                    {promo.buttonText || "Reservar Ahora"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tratamientos */}
      <section id="tratamientos" className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-foreground">
              Nuestros <span className="font-semibold">Tratamientos</span>
            </h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto font-light">
              Soluciones personalizadas basadas en diagnósticos precisos y
              tecnología avanzada
            </p>
          </div>

          {/* Tratamientos Faciales */}
          <div className="mb-16">
            <h3 className="text-3xl font-semibold mb-2 text-foreground">
              Tratamientos Faciales
            </h3>
            <p className="text-foreground/80 mb-8 font-light">
              Rejuvenecimiento y revitalización con protocolos personalizados
              que respetan la fisiología de tu piel
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {tratamientosFaciales.map((tratamiento, index) => (
                <Card
                  key={index}
                  className="border border-border hover:shadow-lg transition-shadow"
                >
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-foreground mb-2">
                      {tratamiento.nombre}
                    </h4>
                    <p className="text-sm text-foreground/80 font-light">
                      {tratamiento.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Tratamientos Corporales */}
          <div className="mb-16">
            <h3 className="text-3xl font-semibold mb-2 text-foreground">
              Tratamientos Corporales
            </h3>
            <p className="text-foreground/80 mb-8 font-light">
              Moldeado, tonificación y tratamientos localizados con tecnología
              de última generación
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {tratamientosCorporales.map((tratamiento, index) => (
                <Card
                  key={index}
                  className="border border-border hover:shadow-lg transition-shadow"
                >
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-foreground mb-2">
                      {tratamiento.nombre}
                    </h4>
                    <p className="text-sm text-foreground/80 font-light">
                      {tratamiento.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-semibold mb-2 text-foreground">
              Tratamientos Capilares
            </h3>
            <p className="text-foreground/80 mb-8 font-light">
              Soluciones integrales para la salud capilar y tratamientos
              especializados
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {tratamientosCapilares.map((tratamiento, index) => (
                <Card
                  key={index}
                  className="border border-border hover:shadow-lg transition-shadow"
                >
                  <CardContent className="pt-6">
                    <h4 className="font-semibold text-foreground mb-2">
                      {tratamiento.nombre}
                    </h4>
                    <p className="text-sm text-foreground/80 font-light">
                      {tratamiento.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Button
              onClick={handleCalendlyClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-sm font-medium inline-flex items-center gap-2"
            >
              Reserva tu Consulta
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* gift card */}

      <section id="tarjeta-regalo" className="py-24 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-1">
              {/* <div className="relative h-[600px] rounded-sm overflow-hidden shadow-lg">
              
              </div> */}
              <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-foreground">
                Regala <span className="font-semibold">Bienestar</span>
              </h2>
              <p className="text-lg text-foreground/80 max-w-2xl mb-6 font-light">
                Con la <span className="font-semibold">Tarjeta regalo Trucare</span>, aciertas siempre: tratamientos de
                calidad, resultados visibles y una experiencia que marca la
                diferencia.
              </p>

              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Elige Cómo Quieres Regalar
                </h3>
                <p className="text-foreground/80 mb-1 font-light">
                  <span className="font-semibold">Opción por Importe:</span>{" "}
                  Regala la cantidad que desees. La persona agasajada podrá
                  elegir el tratamiento que prefiera.
                </p>

                <p className="text-foreground/80 mb-1 font-light">
                  <span className="font-semibold">Opción por Tratamiento:</span>{" "}
                  Regala un servicio específico (ej. "Pack glow" o "Relleno de
                  labios").
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 mt-2 text-foreground">
                  Cómo Funciona
                </h3>
                <p className="text-foreground/80 mb-1 font-light">
                  <span className="font-semibold">1. Solicítala:</span> Envíame
                  un WhatsApp o utiliza el formulario de contacto indicando el
                  importe o tratamiento que deseas regalar.
                </p>
                <p className="text-foreground/80 mb-1 font-light">
                  <span className="font-semibold">2. Recíbela:</span> Te la
                  puedo enviar en formato digital por email, lista para imprimir
                  o reenviar, o puedes recoger la tarjeta física en consulta.
                </p>
                <p className="text-foreground/80 mb-1 font-light">
                  <span className="font-semibold">3. Canje:</span> El
                  destinatario solo tiene que contactarme para agendar su cita
                  de valoración y disfrutar de su regalo.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-2 mt-2 text-foreground">
                  Condiciones Importantes
                </h3>
                <p className="text-foreground/80 mb-1 text-xs font-light">
                  * La tarjeta es válida por 12 meses desde la fecha de compra.
                </p>
                <p className="text-foreground/80 mb-1 text-xs font-light">
                  * Todos los tratamientos se inician con la valoración
                  dermoestética para garantizar la máxima seguridad y
                  resultados.
                </p>
              </div>

                <div className="text-center mt-8">
            <Button
              onClick={handleCalendlyClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-1 rounded-sm font-medium inline-flex items-center gap-2"
            >
              Solicitar tarjeta regalo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
            </div>

            <div className="order-2">
              <img
                src="/images/tarjeta-regalo.jpeg"
                alt="Tarjeta Regalo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-24 bg-background ">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-foreground">
              Lo que dicen mis <span className="font-semibold">Pacientes</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {testimonios.map((testimonio, index) => (
              <Card key={index} className="border border-border">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonio.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="text-foreground/90 mb-4 font-light italic">
                    "{testimonio.texto}"
                  </p>
                  <p className="font-semibold text-foreground">
                    {testimonio.nombre}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <a
              // href="https://www.google.com/search?q=TruCare+Dermoest%C3%A9tica"
              href="https://www.google.com/search?sca_esv=eb68ead9e93085bb&sxsrf=AE3TifO1IihwZc6mxibiIyGA1LAjMmuLIw:1762423959777&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E8Eax6ByFScbQuChHPLv2X8aPvm3brfHzR8s5L-6xrZmhfl8kgHDvGxaYv0Vx1qEjcM3KQBJUfIT77zSAXXFjJRfMD7HjNq0N2auyTBhU0WcUHC6ew%3D%3D&q=TruCare+Dermoest%C3%A9tica+Rese%C3%B1as&sa=X&ved=2ahUKEwivtcPwpN2QAxUKSKQEHeWMNPwQ0bkNegQIOhAE&biw=1679&bih=914&dpr=2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-sm font-medium transition-colors"
            >
              Ver todas las reseñas en Google
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-foreground">
              Preguntas <span className="font-semibold">Frecuentes</span>
            </h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto font-light">
              Resuelve tus dudas sobre nuestros tratamientos
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="border border-border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedFAQ(expandedFAQ === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors text-left"
                >
                  <h3 className="font-semibold text-foreground pr-4">
                    {faq.pregunta}
                  </h3>
                  {expandedFAQ === index ? (
                    <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 pb-6 border-t border-border">
                    <p
                      className="text-foreground/80 font-light leading-relaxed"
                      style={{ whiteSpace: "pre-line" }}
                    >
                      {faq.respuesta}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        id="newsletter"
        className="py-24 bg-primary text-primary-foreground"
      >
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-2">
              Recibe nuestras <span className="font-semibold">Promociones</span>
            </h2>
            <p className="text-primary-foreground/90 mb-8 font-light">
              Suscríbete para estar al tanto de nuestras ofertas exclusivas
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <div className="grid md:grid-cols-3 gap-3">
                <Input
                  type="text"
                  value={newsletterName}
                  onChange={e => setNewsletterName(e.target.value)}
                  placeholder="Tu nombre"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 rounded-sm"
                />
                <Input
                  type="email"
                  value={newsletterEmail}
                  required
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 rounded-sm"
                />
                <Input
                  type="tel"
                  value={newsletterPhone}
                  onChange={e => setNewsletterPhone(e.target.value)}
                  placeholder="+34 614 518 135"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 rounded-sm"
                />
              </div>
              <div className="text-left">
                <Checkbox required className="mr-1" />
                <span className="text-xs text-primary-foreground/80 font-light">
                  Acepto la{" "}
                  <a href="/files/privacity_trucare.pdf" download>
                    Política de Privacidad
                  </a>{" "}
                  y deseo recibir comunicaciones comerciales de Trucare.
                </span>
              </div>

              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-sm font-medium py-6"
              >
                Suscribirse
              </Button>
              <p className="text-xs text-primary-foreground/80 font-light">
                ✓ Prometo que no enviaré spam. Respeto tu privacidad.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-foreground">
              Ponte en <span className="font-semibold">Contacto</span>
            </h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto font-light">
              Estamos aquí para responder tus preguntas y ayudarte a encontrar
              el tratamiento perfecto
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Formulario */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-light">
                  Envíanos un <span className="font-semibold">Mensaje</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-sm font-medium mb-2"
                    >
                      Nombre Completo
                    </label>
                    <Input
                      id="nombre"
                      value={formData.name}
                      onChange={e =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      placeholder="Tu nombre"
                      className="rounded-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={e =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      placeholder="tu@email.com"
                      className="rounded-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-sm font-medium mb-2"
                    >
                      Teléfono
                    </label>
                    <Input
                      id="telefono"
                      type="tel"
                      value={formData.phone}
                      onChange={e =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                      placeholder="+34 614 518 135"
                      className="rounded-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mensaje"
                      className="block text-sm font-medium mb-2"
                    >
                      Mensaje
                    </label>
                    <Textarea
                      id="mensaje"
                      value={formData.message}
                      onChange={e =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      placeholder="Cuéntanos cómo podemos ayudarte..."
                      rows={4}
                      className="rounded-sm"
                    />
                  </div>
                  <div className="text-left">
                    <Checkbox required className="mr-1" />
                    <span className="text-xs text-foreground/80 font-light">
                      He leído y acepto la{" "}
                      <a href="/files/privacity_trucare.pdf" download>
                        Política de Privacidad
                      </a>{" "}
                      y el tratamiento de mis datos para resolver mi consulta.
                    </span>
                  </div>

                  {/* <Checkbox required>
                    Sí, quiero recibir novedades y ofertas de Trucare{" "}
                  </Checkbox> */}
                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm font-medium"
                  >
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Información de Contacto */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-light">
                    Información de{" "}
                    <span className="font-semibold">Contacto</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      {/* <h4 className="font-semibold text-foreground mb-1">
                        Dirección
                      </h4> */}
                      <p className="font-semibold text-foreground mb-1">
                        134-136, Rbla. de Sta. Cruz
                        <br />
                        38001 Santa Cruz de Tenerife
                      </p>
                      <p
                        className="text-foreground/80 text-sm font-light"
                        style={{
                          display: "flex",
                        }}
                      >
                        1h de parking gratuito en el Hotel Mencey
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      {/* <h4 className="font-semibold text-foreground mb-1">
                        Teléfono
                      </h4> */}
                      <a
                        href="tel:+34614518135"
                        className="hover:text-primary font-semibold text-foreground mb-1"
                      >
                        +34 614 518 135
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      {/* <h4 className="font-semibold text-foreground mb-1">
                        Email
                      </h4> */}
                      <a
                        href="mailto:trucare.carla@gmail.com"
                        className=" hover:text-primary font-semibold text-foreground mb-1"
                      >
                        trucare.carla@gmail.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={handleCalendlyClick}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 rounded-sm font-medium text-lg"
              >
                Pedir cita
                <CalendarDaysIcon className="h-4 w-4 flex-shrink-0" />
              </Button>
            </div>
          </div>

          {/* Mapa */}
          <div className="mt-16 rounded-sm overflow-hidden shadow-lg h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.5123456789!2d-16.2549!3d28.3881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc41cc5c5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2s134-136%20Rbla.%20de%20Sta.%20Cruz%2C%2038001%20Santa%20Cruz%20de%20Tenerife!5e0!3m2!1ses!2ses!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Ubicación de TruCare Dermoestética"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
