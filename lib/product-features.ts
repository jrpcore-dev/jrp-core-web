export const VENDIA_FEATURES = [
  {
    title: "Inventario en tiempo real",
    description: "Cada venta actualiza existencias al instante y ayuda a detectar faltantes antes de que afecten la operación.",
    visual: "inventory",
  },
  {
    title: "Ve cuánto vendes y cuánto te queda",
    description: "Compara tus ventas por semana o mes y revisa la utilidad, el ticket promedio y los productos más vendidos.",
    visual: "reports",
  },
] as const;

export const BARBER_FEATURES = [
  {
    title: "Organiza las citas de cada barbero",
    description: "Consulta la agenda por día o semana y mira qué barbero y qué estación están disponibles. Ajusta la duración según el servicio para evitar citas encimadas.",
  },
  {
    title: "Venta Cruzada de Productos Capilares",
    description: "Suma ceras, pomadas, aceites de barba y tónicos directo a la cuenta del cliente en un solo paso durante el checkout.",
  },
  {
    title: "Calcula las comisiones del equipo",
    description: "Consulta cuánto le corresponde a cada barbero por los servicios que realizó y los productos que vendió.",
  },
  {
    title: "Historial de Estilo y Preferencias",
    description: "Guarda notas del corte (número de navaja, tipo de degradado) y preferencias para brindar una atención personalizada que fideliza.",
  },
] as const;
