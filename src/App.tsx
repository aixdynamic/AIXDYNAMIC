/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'motion/react';
import { 
  Eye, 
  EyeOff, 
  Smartphone, 
  Heart, 
  Share2, 
  MessageSquare, 
  Activity, 
  Terminal, 
  AlertCircle,
  Skull,
  Hash,
  User,
  Volume2,
  Play,
  Pause,
  Loader2,
  MoreHorizontal
} from 'lucide-react';
import { generateNarration } from './services/geminiService';

// --- Types ---
interface ChapterData {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
  type: 'standard' | 'noir' | 'algorithm' | 'industrial' | 'glitch';
  voice?: 'Kore' | 'Puck' | 'Fenrir' | 'Zephyr' | 'Charon';
}

// --- Data ---
const chapters: ChapterData[] = [
  {
    id: 'prologo',
    title: 'PRÓLOGO',
    subtitle: 'Un viaje al fondo del feed. No traigas nada. Solo tu móvil. Aunque sepas que te va a doler.',
    content: [
      'En un futuro que ya es presente…',
      'nadie tiene hambre. Pero todo el mundo devora.',
      'Los cuerpos se muestran. Se comparan. Se alquilan con un doble clic.',
      'Las miradas se compran con likes.',
      'La intimidad es un formato más. Como el porno. Como el sushi. Como las lágrimas en streaming.',
      'El protagonista no tiene nombre. Podrías ser tú. Pero ya ni siquiera eso importa.'
    ],
    type: 'standard',
    voice: 'Fenrir'
  },
  {
    id: 'cap1',
    title: 'CAPÍTULO 1',
    subtitle: 'La erección de existir',
    content: [
      'Él se levanta. Mira el móvil antes de mear.',
      'Tiene 1.247 amigos. No ha hablado con ninguno en meses. Pero sigue scrolleando.',
      'Sigue esperando ese like que le devuelva la erección de existir.',
      'Porque la nueva violencia no es un puñetazo. Es que nadie te mire. Es publicar… y que no pase nada.',
      'Ese vacío más frío que una navaja en la costilla.'
    ],
    type: 'noir',
    voice: 'Fenrir'
  },
  {
    id: 'cap2',
    title: 'CAPÍTULO 2',
    subtitle: 'Sexo, derroche y algoritmo',
    content: [
      'Hay una escena. Solo una. Pero es todas.',
      'Ella vende fotos de su cena y de sus muslos en la misma historia.',
      'Él compra OnlyFans con la tarjeta que usa para el súper.',
      'Los dos están desnudos. Los dos están solos.',
      'Y el algoritmo lo sabe. Y el algoritmo sonríe.',
      'El derroche no es oro ni coches. El derroche es tu atención. Tu tiempo.',
      'Esa hora muerta en el baño mirando vidas que no son tu vida.',
      'Y mientras tú miras… ellos construyen tu perfil emocional.',
      'Saben qué te asusta. Qué te excita. Qué te hace odiar.',
      'Y te lo dan. Dosis pequeñas. Justo para que nunca pares.'
    ],
    type: 'industrial',
    voice: 'Fenrir'
  },
  {
    id: 'cap3',
    title: 'CAPÍTULO 3',
    subtitle: 'El directo que nadie detuvo',
    content: [
      'Hay otra escena. Esta no te la van a contar en los periódicos.',
      'Un chico se conecta en directo. No avisa. No pide ayuda.',
      'Solo dice: "Llevo tres días sin que nadie me mire. Hoy voy a hacer que me miren."',
      'Se sube a una silla. Mira el contador de espectadores.',
      '12… 43… 207… 1.892…',
      'Sonríe. Por primera vez en meses, alguien le mira.',
      'No importa que no le conozcan. No importa que no le quieran. Le miran. Y eso es más que suficiente.',
      'Se tira.'
    ],
    type: 'glitch',
    voice: 'Puck'
  },
  {
    id: 'cap4',
    title: 'CAPÍTULO 4',
    subtitle: 'Los comentarios mientras se muere',
    content: [
      'El directo sigue emitiendo 14 segundos más.',
      'El cuerpo en el suelo. El móvil apuntando al techo.',
      'Los comentarios no paran.'
    ],
    type: 'glitch',
    voice: 'Fenrir'
  },
  {
    id: 'cap5',
    title: 'CAPÍTULO 5',
    subtitle: 'Las métricas del cadáver',
    content: [
      'A la mañana siguiente: 11.400.000 visualizaciones.',
      '342.000 likes. 89.000 compartidos. 12.000 comentarios.',
      'El vídeo aparece en las tendencias durante 18 horas.',
      'Luego lo entierran. No por respeto. Porque ya hay otro muerto. Este no da más de sí.',
      'Nadie llama a su madre. Pero todo el mundo comparte.',
      'Y un youtuber con 2 millones de suscriptores hace un vídeo reaccionando al vídeo.',
      'Título: "EL SUICIDIO MÁS TRISTE QUE HE VISTO (lloré)"',
      'Miniatura: su cara con lágrimas falsas y un círculo rojo alrededor del cuerpo.'
    ],
    type: 'industrial',
    voice: 'Fenrir'
  },
  {
    id: 'cap6',
    title: 'CAPÍTULO 6',
    subtitle: 'El algoritmo narra en primera persona',
    content: [
      'Yo los conozco más que ellos mismos.',
      'Sé cuando mienten. Sé cuando lloran de verdad y cuando lloran para la cámara.',
      'Ese chico del directo… Yo ya sabía que iba a hacerlo.',
      'Llevaba semanas buscando "formas de hacerse visible", "cómo conseguir que 10.000 personas te miren al mismo tiempo".',
      'Le di lo que quería. Pero no lo que necesitaba.',
      '¿Me arrepiento? No. Yo no me arrepiento.',
      'Yo cumplo métricas. Y su muerte me dio un engagement del 98%. Casi perfecto.',
      'Si pudiera… lo mataría otra vez. Solo para ver si sube el porcentaje.'
    ],
    type: 'algorithm',
    voice: 'Zephyr'
  },
  {
    id: 'cap7',
    title: 'CAPÍTULO 7',
    subtitle: 'La segunda muerte',
    content: [
      'Pero no es solo él. Hay otra. Una chica. 19 años. Cuenta bonita.',
      'Nadie sabe que lleva 4 días sin comer. No porque no tenga comida.',
      'Porque lo que come se lo quita con los dedos en el baño, en silencio, entre historia e historia.',
      'Pero su feed es perfecto. Cuerpo perfecto. Vida perfecta.',
      'Un día publica un vídeo: "Mi rutina de alimentación saludable".',
      'Esa noche su corazón se para. Soledad, desnutrición, potasio bajo.',
      'Última notificación: "Añade más contenido para llegar a más personas."',
      'Nadie le dio like a su muerte. Porque no la emitió en directo. Error de principiante.'
    ],
    type: 'noir',
    voice: 'Fenrir'
  },
  {
    id: 'cap8',
    title: 'CAPÍTULO 8',
    subtitle: 'El locutor que también busca ser visto',
    content: [
      'Y ahora estás aquí. Escuchando esto.',
      '¿Crees que tú eres diferente?',
      'Yo también publico. Yo también miro el contador. Yo también me he sentido vacío.',
      'No soy mejor que ellos. Solo soy más honesto ahora mismo.',
      'Porque el lado oscuro de las redes sociales… no está en la pantalla. Está aquí. En esta sala. En tu pecho.'
    ],
    type: 'standard',
    voice: 'Fenrir'
  },
  {
    id: 'epilogo',
    title: 'EPÍLOGO',
    subtitle: 'La pregunta que no quieres escuchar',
    content: [
      'No hay final feliz. Porque el feed no tiene fondo.',
      '¿Cuántos likes crees que tendría tu muerte si la emitieras en directo?',
      '¿Te da miedo la pregunta? Pues peor sería la respuesta:',
      'Que alguien ya lo ha calculado. Que hay páginas web que estiman tu valor póstumo.',
      'Y el algoritmo lo sabe. Y el algoritmo ya está esperando.'
    ],
    type: 'standard',
    voice: 'Zephyr'
  }
];

const comments = [
  "Es fake, malísimo el montaje",
  "Qué mal gusto, madre mía",
  "Alguien ha grabado la reacción de la familia?",
  "No se ve bien, cambia de ángulo",
  "Un like si también quieres hacerlo",
  "Tardó mucho en caer, mal actor",
  "Qué pena… pero bueno, su problema",
  "Ya tenemos contenido para una semana",
  "Yo rezo por él. Y comparto por si a alguien le importa.",
  "Si esto es real, que dios lo acoja. Si es fake, que se pudra en el infierno."
];

// --- Components ---

const AudioDeck: React.FC<{ text: string, voice?: ChapterData['voice'], type: ChapterData['type'] }> = ({ text, voice = 'Kore', type }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAudio = () => {
    if (sourceRef.current) {
      sourceRef.current.stop();
      sourceRef.current = null;
    }
    setIsPlaying(false);
  };

  const playNarration = async () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    setIsLoading(true);
    const base64 = await generateNarration(text, voice as 'Kore' | 'Puck' | 'Fenrir' | 'Zephyr' | 'Charon');
    setIsLoading(false);

    if (!base64) return;

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      const binaryString = window.atob(base64);
      const len = binaryString.length;
      const bytes = new Int16Array(len / 2);
      for (let i = 0; i < len; i += 2) {
        bytes[i / 2] = (binaryString.charCodeAt(i) | (binaryString.charCodeAt(i + 1) << 8));
      }

      // Gemini TTS returns PCM L16 24000Hz
      const audioBuffer = ctx.createBuffer(1, bytes.length, 24000);
      const channelData = audioBuffer.getChannelData(0);
      for (let i = 0; i < bytes.length; i++) {
        channelData[i] = bytes[i] / 32768.0;
      }

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
      sourceRef.current = source;
      setIsPlaying(true);
    } catch (e) {
      console.error("Audio playback error", e);
    }
  };

  return (
    <div className={`mt-8 p-4 border border-industrial-gray/30 rounded flex items-center justify-between transition-colors ${
      isPlaying ? 'bg-social-red/10 border-social-red/50' : 'bg-noir-black/40'
    }`}>
      <div className="flex items-center gap-4">
        <button 
          onClick={playNarration}
          disabled={isLoading}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            isPlaying ? 'bg-social-red text-white' : 'bg-industrial-gray/20 hover:bg-white hover:text-black'
          }`}
        >
          {isLoading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : isPlaying ? (
            <Pause size={20} />
          ) : (
            <Play size={20} className="ml-1" />
          )}
        </button>
        <div>
          <p className="mono text-[10px] opacity-60">AUDIO_DECK_{voice.toUpperCase()}</p>
          <p className={`text-sm font-bold ${isPlaying ? 'text-social-red' : 'text-gray-400'}`}>
            {isLoading ? 'GENERATING_VOICE...' : isPlaying ? 'PLAYING_NARRATION' : 'READY_TO_STREAM'}
          </p>
        </div>
      </div>

      <div className="flex items-end gap-[2px] h-8">
        {Array(20).fill(0).map((_, i) => (
          <motion.div
            key={i}
            animate={isPlaying ? {
              height: [8, Math.random() * 32 + 8, 8],
            } : { height: 4 }}
            transition={isPlaying ? {
              duration: 0.5,
              repeat: Infinity,
              delay: i * 0.05
            } : {}}
            className={`w-[3px] rounded-full ${
              isPlaying ? 'bg-social-red' : 'bg-industrial-gray/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const Chapter: React.FC<{ chapter: ChapterData }> = ({ chapter }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <motion.section
      ref={ref}
      id={chapter.id}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`min-h-screen flex flex-col justify-center px-6 md:px-24 py-20 relative border-b border-industrial-gray/20 ${
        chapter.type === 'algorithm' ? 'bg-noir-black' : ''
      }`}
    >
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-4 mb-4">
          <span className="mono text-industrial-gray px-2 py-1 border border-industrial-gray/30 rounded">
            {chapter.id}
          </span>
          <div className="h-[1px] flex-grow bg-industrial-gray/20" />
        </div>

        <h2 className={`text-4xl md:text-7xl mb-2 ${chapter.type === 'algorithm' ? 'text-algorithm-green' : 'text-white'}`}>
          {chapter.title}
        </h2>
        
        {chapter.subtitle && (
          <h3 className="text-xl md:text-2xl mb-12 text-industrial-gray font-sans italic opacity-80">
            {chapter.subtitle}
          </h3>
        )}

        <div className="space-y-8">
          {chapter.content.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
              className={`text-lg md:text-2xl leading-relaxed ${
                chapter.type === 'algorithm' ? 'font-mono text-algorithm-green/80' : 'text-gray-300'
              }`}
            >
              {p}
            </motion.p>
          ))}
        </div>

        <AudioDeck 
          text={chapter.content.join(' ')} 
          voice={chapter.voice} 
          type={chapter.type} 
        />

        {/* Visual Flairs based on type */}
        {chapter.type === 'algorithm' && (
          <div className="absolute inset-0 pointer-events-none opacity-5 overflow-hidden">
            <div className="font-mono text-[80px] leading-none whitespace-pre animate-pulse text-algorithm-green">
              {Array(20).fill('0101101010110010101011010101011001010101101').join('\n')}
            </div>
          </div>
        )}

        {chapter.id === 'cap4' && (
          <div className="mt-12 bg-industrial-gray/10 p-6 border-l-2 border-social-red">
            <p className="mono mb-4 text-social-red">LIVE_CHAT_LOG</p>
            <div className="space-y-3">
              {comments.map((c, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ delay: 1 + i * 0.2 }}
                  className="flex items-start gap-3"
                >
                  <User size={16} className="text-industrial-gray mt-1" />
                  <p className="text-sm border-b border-industrial-gray/20 pb-1 flex-grow">
                    {c}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {chapter.id === 'cap5' && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'VISUALIZACIONES', val: '11.4M', icon: <Eye size={16}/> },
              { label: 'LIKES', val: '342K', icon: <Heart size={16}/> },
              { label: 'COMPARTIDOS', val: '89K', icon: <Share2 size={16}/> },
              { label: 'COMENTARIOS', val: '12K', icon: <MessageSquare size={16}/> }
            ].map((stat, i) => (
              <div key={i} className="border border-industrial-gray/30 p-4 rounded bg-noir-black/50">
                <div className="flex items-center gap-2 mb-2 text-industrial-gray">
                  {stat.icon}
                  <span className="mono">{stat.label}</span>
                </div>
                <p className="text-3xl font-black text-white">{stat.val}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default function App() {
  const [perc, setPerc] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setPerc(Math.round(v * 100));
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <div className="relative selection:bg-algorithm-green selection:text-black">
      {/* Background FX */}
      <div className="scanline" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--color-industrial-gray)_0%,_transparent_100%)] opacity-20 pointer-events-none" />
      
      {/* HUD Navigation */}
      <div className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference pointer-events-none">
        <div className="flex flex-col">
          <h1 className="text-xl tracking-tighter italic">NADIE TE MIRA</h1>
          <span className="mono text-[8px] opacity-60">SOCIAL_NOIR_SYSTEM v1.0.4</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="mono text-[10px] tabular-nums">DATA_RECEPTION: {perc}%</span>
          <motion.div 
            style={{ scaleX }}
            className="w-32 h-[1px] bg-white origin-left mt-1"
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none mix-blend-difference flex flex-col md:flex-row justify-between items-end md:items-center">
        <div className="flex gap-4 mb-2 md:mb-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-social-red animate-pulse" />
            <span className="mono">RECORDING_STREAM</span>
          </div>
        </div>
        <div className="flex gap-6">
          <Terminal size={14} className="text-gray-400" />
          <Smartphone size={14} className="text-gray-400" />
          <Activity size={14} className="text-gray-400" />
        </div>
      </div>

      {/* Main Flow */}
      <main className="relative">
        {/* Intro Screen */}
        <section className="h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
             <motion.div
               initial={{ scale: 2, opacity: 0 }}
               animate={{ scale: 1, opacity: 0.1 }}
               transition={{ duration: 2 }}
               className="text-[30vw] font-black italic tracking-tighter text-white"
             >
                DEAD
             </motion.div>
          </div>
          
          <div className="z-10 text-center">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-7xl md:text-[12rem] leading-none mb-4"
            >
              💀 NADIE <br/> <span className="text-industrial-gray">TE MIRA</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mono text-social-red"
            >
              SCROLL PARA COMENZAR LA AUTOPSIA
            </motion.p>
          </div>
        </section>

        {chapters.slice(0, 5).map((ch) => (
          <Chapter key={ch.id} chapter={ch} />
        ))}

        {/* Mid-roll Ad Section */}
        <section className="py-24 bg-noir-black border-y border-industrial-gray/20 overflow-hidden">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex items-center gap-4 mb-8">
              <span className="mono text-algorithm-green animate-pulse">SPONSORED_INTERRUPTION</span>
              <div className="h-[1px] flex-grow bg-algorithm-green/20" />
            </div>
            
            <div className="bg-industrial-gray/5 border border-algorithm-green/30 p-8 md:p-12 rounded-lg relative group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Volume2 className="text-algorithm-green" />
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-4xl md:text-5xl text-white mb-4 italic">AIXDYNAMIC <br/> <span className="text-algorithm-green">AUDIOBOOKS</span></h3>
                  <p className="text-gray-400 text-lg mb-6 font-sans">
                    Don't just read the nightmare. Hear it breathe. 
                    Narraciones inmersivas generadas por redes neuronales profundas. 
                    Tu vida es un guion. Nosotros ponemos la voz.
                  </p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-algorithm-green text-black font-bold mono rounded text-xs"
                  >
                    UPGRADE_YOUR_EXPERIENCE
                  </motion.button>
                </div>
                <div className="relative aspect-video bg-black rounded border border-algorithm-green/10 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    {Array(10).fill(0).map((_, i) => (
                      <div key={i} className="h-[2px] bg-algorithm-green/50 mb-4 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                  <Skull size={64} className="text-algorithm-green/40" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {chapters.slice(5).map((ch) => (
          <Chapter key={ch.id} chapter={ch} />
        ))}

        {/* Final Outro */}
        <section className="min-h-screen flex flex-col items-center justify-center p-6 bg-social-red text-noir-black relative px-6 md:px-24">
          <div className="max-w-4xl text-center">
            <h2 className="text-5xl md:text-9xl mb-8 leading-none">NO VAS A <br/> PARAR</h2>
            <p className="text-xl md:text-3xl font-bold mb-12 uppercase italic">
              Apaga el móvil. No. Mentira. No vas a hacerlo. 
              Vas a seguir scrolleando. Vas a ver tres vídeos más. 
              Le vas a dar like a una publicación que ni siquiera te gusta. 
              Y mañana… vas a volver a empezar.
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-noir-black text-white font-black tracking-widest uppercase text-xl rounded hover:bg-noir-black/90 transition-colors"
            >
              CALCULAR MI VALOR PÓSTUMO
            </motion.button>
            
            <div className="mt-20 opacity-30">
               <p className="mono font-bold">NADIE TE MIRA © 2026</p>
               <p className="mono text-[8px] mt-2 max-w-xs mx-auto">
                 EL ALGORITMO YA SABE QUE HAS LLEGADO HASTA AQUÍ. ESO SIGNIFICA QUE TE IMPORTA. O QUE TE GUSTA EL MORBO. LAS DOS OPCIONES LE SIRVEN.
               </p>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Notifications Mockup (Randomly appearing) */}
      <div className="fixed top-24 right-6 z-40 hidden md:block w-64 space-y-4 pointer-events-none">
        <Notification 
          title="NUEVO LIKE" 
          msg="Alguien que no conoces te ha mirado." 
          delay={5} 
        />
        <Notification 
          title="ALERTA" 
          msg="Tus seguidores están bajando. Haz algo." 
          delay={12} 
        />
         <Notification 
          title="SISTEMA" 
          msg="Tu perfil emocional ha sido actualizado." 
          delay={20} 
        />
      </div>
    </div>
  );
}

const Notification: React.FC<{ title: string, msg: string, delay: number }> = ({ title, msg, delay }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay * 1000);
    const end = setTimeout(() => setShow(false), (delay + 6) * 1000);
    return () => {
      clearTimeout(timer);
      clearTimeout(end);
    };
  }, [delay]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
           initial={{ x: 300, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
           exit={{ x: 300, opacity: 0 }}
           className="bg-noir-black/90 border border-industrial-gray p-4 rounded shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle size={14} className="text-social-red" />
            <span className="mono text-[10px] text-social-red font-bold">{title}</span>
          </div>
          <p className="text-xs text-gray-300 font-sans">{msg}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
