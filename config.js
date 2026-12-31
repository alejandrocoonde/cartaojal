// Hora peninsular. Los días van del domingo (0) al sábado (6).
export const horario = [
  {dias:[1,2,3,4], nombre:"Lunes a jueves", tramos:[["09:00","12:45"],["16:00","18:45"]]},
  {dias:[5], nombre:"Viernes", tramos:[["08:30","11:30"]]},
  {dias:[6,0], nombre:"Sábados y domingos", tramos:[]}
]
export const cierres = [] // Fechas AAAA-MM-DD
export const libros = [
  ["Julia está bien","Bárbara Montes","Julia escucha a su abuela Carmen contar la historia de su juventud en Madrid. Entre recuerdos de guerra y decisiones difíciles, las dos descubren cuánto les quedaba por preguntarse.","Consultar disponibilidad"],
  ["Platero y yo","Juan Ramón Jiménez","Un pequeño burro gris acompaña al poeta por Moguer. Cada paseo deja una estampa breve de la vida del pueblo, desde el bullicio de los niños hasta el silencio del campo.","Consultar disponibilidad"],
  ["Nada","Carmen Laforet","Andrea llega a Barcelona para estudiar en la universidad. En el piso familiar de la calle Aribau, las tensiones de la posguerra ponen a prueba su deseo de independencia.","Consultar disponibilidad"]
]
