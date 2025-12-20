import * as React from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { 
  Trophy, 
  MessageCircle, 
  Bell, 
  CreditCard, 
  HelpCircle, 
  Ticket,
  CheckCircle
} from "lucide-react"

export type ChatMessageType = "incoming" | "outgoing" | "system"

interface ChatMessage {
  id: string
  type: ChatMessageType
  content: string
  sender?: string
  timestamp: Date
  avatar?: string
  status?: "sent" | "delivered" | "read"
}

interface ChatSection {
  id: string
  title: string
  description?: string
  icon: React.ReactNode
  iconColor: string
  messages: ChatMessage[]
  unreadCount?: number
}

interface MessageBoxChatProps extends React.ComponentProps<"div"> {
  sections?: ChatSection[]
  showTimestamps?: boolean
  showAvatars?: boolean
  compact?: boolean
}

const messageTypeStyles: Record<ChatMessageType, string> = {
  incoming: "bg-muted text-muted-foreground mr-auto rounded-bl-none",
  outgoing: "bg-primary text-primary-foreground ml-auto rounded-br-none",
  system: "bg-secondary text-secondary-foreground mx-auto text-center text-sm italic",
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("es-VE", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return "Ahora"
  if (diffMins < 60) return `Hace ${diffMins} min`
  if (diffHours < 24) return `Hace ${diffHours}h`
  if (diffDays < 7) return `Hace ${diffDays}d`
  return date.toLocaleDateString("es-VE", { day: "numeric", month: "short" })
}

function MessageStatus({ status }: { status?: "sent" | "delivered" | "read" }) {
  if (!status) return null
  
  return (
    <span className="ml-1">
      {status === "sent" && <CheckCircle className="w-3 h-3 text-gray-400 inline" />}
      {status === "delivered" && <CheckCircle className="w-3 h-3 text-gray-400 inline" />}
      {status === "read" && <CheckCircle className="w-3 h-3 text-blue-400 inline" />}
    </span>
  )
}

function ChatMessageBubble({
  message,
  showTimestamp = true,
  showAvatar = true,
}: {
  message: ChatMessage
  showTimestamp?: boolean
  showAvatar?: boolean
}) {
  const isOutgoing = message.type === "outgoing"
  const isSystem = message.type === "system"

  return (
    <div
      className={cn(
        "flex items-end gap-2 mb-3",
        isOutgoing && "flex-row-reverse",
        isSystem && "justify-center"
      )}
    >
      {/* Avatar */}
      {showAvatar && !isSystem && (
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0",
            isOutgoing
              ? "bg-primary/20 text-primary"
              : "bg-muted-foreground/20 text-muted-foreground"
          )}
        >
          {message.avatar ? (
            <img
              src={message.avatar}
              alt={message.sender || "Usuario"}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            (message.sender?.charAt(0) || "U").toUpperCase()
          )}
        </div>
      )}

      {/* Message Bubble */}
      <div className="flex flex-col max-w-[75%]">
        {/* Sender Name */}
        {message.sender && !isSystem && !isOutgoing && (
          <span className="text-xs text-muted-foreground mb-1 ml-1">
            {message.sender}
          </span>
        )}

        <div
          className={cn(
            "px-4 py-2.5 rounded-2xl shadow-sm",
            messageTypeStyles[message.type]
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>

        {/* Timestamp & Status */}
        {showTimestamp && (
          <span
            className={cn(
              "text-xs text-muted-foreground/70 mt-1 flex items-center",
              isOutgoing ? "justify-end mr-1" : "ml-1"
            )}
          >
            {formatTime(message.timestamp)}
            {isOutgoing && <MessageStatus status={message.status} />}
          </span>
        )}
      </div>
    </div>
  )
}

function ChatSectionCard({
  section,
  showTimestamps,
  showAvatars,
  compact,
}: {
  section: ChatSection
  showTimestamps?: boolean
  showAvatars?: boolean
  compact?: boolean
}) {
  const lastMessage = section.messages[section.messages.length - 1]
  
  return (
    <Card className="border-border/50 shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <CardHeader className={cn("pb-3 border-b border-border/30", compact && "py-3")}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", section.iconColor)}>
              {section.icon}
            </div>
            <div>
              <CardTitle className={cn("font-semibold", compact ? "text-base" : "text-lg")}>
                {section.title}
              </CardTitle>
              {section.description && (
                <CardDescription className="mt-0.5 text-xs">
                  {section.description}
                </CardDescription>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {section.unreadCount && section.unreadCount > 0 && (
              <span className="w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {section.unreadCount > 9 ? "9+" : section.unreadCount}
              </span>
            )}
            {lastMessage && (
              <span className="text-xs text-muted-foreground">
                {formatRelativeTime(lastMessage.timestamp)}
              </span>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className={cn("pt-4 overflow-y-auto", compact ? "max-h-60" : "max-h-96")}>
        <div className="space-y-1">
          {section.messages.map((message) => (
            <ChatMessageBubble
              key={message.id}
              message={message}
              showTimestamp={showTimestamps}
              showAvatar={showAvatars}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Secciones predefinidas para Rifas La Favorita
export function getDefaultSections(): ChatSection[] {
  const now = Date.now()
  
  return [
    {
      id: "soporte",
      title: "Soporte al Cliente",
      description: "Chat con nuestro equipo de atención",
      icon: <MessageCircle className="w-5 h-5 text-white" />,
      iconColor: "bg-green-500",
      unreadCount: 2,
      messages: [
        {
          id: "s1",
          type: "system",
          content: "Bienvenido al chat de soporte de Rifas La Favorita 🎉",
          timestamp: new Date(now - 3600000),
        },
        {
          id: "s2",
          type: "incoming",
          sender: "María García",
          content: "¡Hola! Soy María del equipo de soporte. ¿En qué puedo ayudarte hoy?",
          timestamp: new Date(now - 3500000),
        },
        {
          id: "s3",
          type: "outgoing",
          content: "Hola María, tengo una pregunta sobre mi boleto #847",
          timestamp: new Date(now - 3400000),
          status: "read"
        },
        {
          id: "s4",
          type: "incoming",
          sender: "María García",
          content: "Claro, con gusto te ayudo. Dame un momento mientras verifico tu boleto en el sistema.",
          timestamp: new Date(now - 3300000),
        },
        {
          id: "s5",
          type: "incoming",
          sender: "María García",
          content: "¡Listo! Tu boleto #847 está confirmado para el sorteo 'Gran Navideño 2025'. El sorteo se realizará el 24 de diciembre. ¡Buena suerte! 🍀",
          timestamp: new Date(now - 3200000),
        },
      ],
    },
    {
      id: "notificaciones",
      title: "Notificaciones",
      description: "Alertas del sistema y actualizaciones",
      icon: <Bell className="w-5 h-5 text-white" />,
      iconColor: "bg-blue-500",
      unreadCount: 3,
      messages: [
        {
          id: "n1",
          type: "system",
          content: "🎉 ¡NUEVO SORTEO! Toyota RAV4 2025 ya está disponible. ¡Compra tu boleto ahora!",
          timestamp: new Date(now - 7200000),
        },
        {
          id: "n2",
          type: "system",
          content: "📢 Recordatorio: El sorteo 'Casa de Ensueño' se realizará este domingo a las 7:00 PM",
          timestamp: new Date(now - 3600000),
        },
        {
          id: "n3",
          type: "system",
          content: "✅ ¡Pago confirmado! Tu compra de 3 boletos para el sorteo #245 ha sido procesada exitosamente",
          timestamp: new Date(now - 1800000),
        },
        {
          id: "n4",
          type: "system",
          content: "🏆 ¡Felicidades a Juan P. de Barinas, ganador del Sorteo Express de Diciembre!",
          timestamp: new Date(now - 900000),
        },
      ],
    },
    {
      id: "pagos",
      title: "Confirmaciones de Pago",
      description: "Estado de tus transacciones",
      icon: <CreditCard className="w-5 h-5 text-white" />,
      iconColor: "bg-amber-500",
      messages: [
        {
          id: "p1",
          type: "system",
          content: "💳 Transacción iniciada - Sorteo: Gran Navideño 2025",
          timestamp: new Date(now - 86400000),
        },
        {
          id: "p2",
          type: "incoming",
          sender: "Sistema de Pagos",
          content: "Hemos recibido tu comprobante de pago. Estamos verificando la transacción...",
          timestamp: new Date(now - 85000000),
        },
        {
          id: "p3",
          type: "incoming",
          sender: "Sistema de Pagos",
          content: "✅ ¡Pago verificado!\n\nDetalles:\n• Sorteo: Gran Navideño 2025\n• Boletos: 3\n• Números: #845, #846, #847\n• Monto: $15.00\n\nTu participación está confirmada. ¡Buena suerte!",
          timestamp: new Date(now - 84000000),
        },
      ],
    },
    {
      id: "sorteos",
      title: "Mis Sorteos Activos",
      description: "Estado de tus participaciones",
      icon: <Ticket className="w-5 h-5 text-white" />,
      iconColor: "bg-purple-500",
      messages: [
        {
          id: "t1",
          type: "system",
          content: "🎫 Tienes 3 sorteos activos con 5 boletos en total",
          timestamp: new Date(now - 172800000),
        },
        {
          id: "t2",
          type: "incoming",
          sender: "Sorteos",
          content: "📋 Gran Navideño 2025\n• Boletos: #845, #846, #847\n• Premio: Toyota RAV4 2025\n• Fecha: 24/12/2025\n• Estado: ⏳ Pendiente",
          timestamp: new Date(now - 170000000),
        },
        {
          id: "t3",
          type: "incoming",
          sender: "Sorteos",
          content: "📋 Sorteo Año Nuevo\n• Boletos: #122, #123\n• Premio: $50,000 en efectivo\n• Fecha: 31/12/2025\n• Estado: ⏳ Pendiente",
          timestamp: new Date(now - 168000000),
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados de Sorteos",
      description: "Historial de sorteos realizados",
      icon: <Trophy className="w-5 h-5 text-white" />,
      iconColor: "bg-yellow-500",
      messages: [
        {
          id: "r1",
          type: "system",
          content: "📊 Últimos resultados disponibles",
          timestamp: new Date(now - 259200000),
        },
        {
          id: "r2",
          type: "incoming",
          sender: "Resultados",
          content: "🏆 Sorteo Black Friday\n• Número ganador: 423\n• Premio: $10,000\n• Ganador: Carmen L. (Barinas)\n• Tu boleto: #156 - No ganador",
          timestamp: new Date(now - 258000000),
        },
        {
          id: "r3",
          type: "incoming",
          sender: "Resultados",
          content: "🏆 Sorteo Express Noviembre\n• Número ganador: 789\n• Premio: Moto Empire\n• Ganador: Pedro G. (Socopó)\n• Tu boleto: #234 - No ganador",
          timestamp: new Date(now - 256000000),
        },
      ],
    },
    {
      id: "ayuda",
      title: "Centro de Ayuda",
      description: "Preguntas frecuentes y guías",
      icon: <HelpCircle className="w-5 h-5 text-white" />,
      iconColor: "bg-gray-500",
      messages: [
        {
          id: "h1",
          type: "system",
          content: "💡 Respuestas rápidas a tus preguntas",
          timestamp: new Date(now - 432000000),
        },
        {
          id: "h2",
          type: "incoming",
          sender: "Asistente",
          content: "¿Cómo comprar boletos?\n\n1️⃣ Ve a 'Sorteos'\n2️⃣ Selecciona el sorteo\n3️⃣ Elige cantidad de boletos\n4️⃣ Completa tus datos\n5️⃣ Realiza el pago\n6️⃣ ¡Recibe confirmación!",
          timestamp: new Date(now - 430000000),
        },
        {
          id: "h3",
          type: "incoming",
          sender: "Asistente",
          content: "¿Métodos de pago?\n\n• Transferencia bancaria\n• Pago Móvil\n• Zelle (USD)\n• Efectivo (en sede)",
          timestamp: new Date(now - 428000000),
        },
        {
          id: "h4",
          type: "incoming",
          sender: "Asistente",
          content: "¿Cómo se determina el ganador?\n\nUsamos los últimos 3 dígitos del premio mayor de la Lotería del Zulia 7A. Es 100% verificable y transparente.",
          timestamp: new Date(now - 426000000),
        },
      ],
    },
  ]
}

export function MessageBoxChat({
  sections,
  showTimestamps = true,
  showAvatars = true,
  compact = false,
  className,
  ...props
}: MessageBoxChatProps) {
  const chatSections = sections || getDefaultSections()
  
  return (
    <div
      className={cn("space-y-6", className)}
      {...props}
    >
      {chatSections.map((section) => (
        <ChatSectionCard
          key={section.id}
          section={section}
          showTimestamps={showTimestamps}
          showAvatars={showAvatars}
          compact={compact}
        />
      ))}
    </div>
  )
}

// Componente de demostración con secciones de Rifas La Favorita
export function MessageBoxChatDemo() {
  return (
    <div className="p-6 max-w-2xl mx-auto bg-background min-h-screen">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black uppercase italic mb-2">
          Centro de Mensajes
        </h2>
        <p className="text-muted-foreground">
          Todas tus conversaciones y notificaciones en un solo lugar
        </p>
      </div>
      <MessageBoxChat
        showTimestamps={true}
        showAvatars={true}
      />
    </div>
  )
}

export default MessageBoxChat
