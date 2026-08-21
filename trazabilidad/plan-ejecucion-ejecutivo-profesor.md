# Informe Ejecutivo para Profesor

## Proyecto
Integracion colaborativa de una propuesta ecommerce en HTML con 5 vistas funcionales, desarrolladas en paralelo por 5 integrantes y consolidadas en la rama `development` para su promocion a `main`.

## Objetivo academico
Demostrar trabajo colaborativo con control de versiones, separacion de responsabilidades por rama, integracion incremental y trazabilidad verificable.

## Entregables principales
- `index.html` (Home)
- `catalogo.html` (Catalogo)
- `producto.html` (Detalle de producto)
- `carrito.html` (Carrito)
- `checkout.html` (Checkout)

## Metodo de trabajo aplicado
1. Se establecio una base comun en `development` con componentes reutilizables (navbar, footer, estilos y script compartido).
2. Se asigno una vista por desarrollador, cada uno trabajando en su propia rama.
3. Cada desarrollador sincronizo su rama con `development`, implemento su vista y registro su trazabilidad.
4. Se realizaron merges secuenciales de cada rama a `development` para consolidar la solucion completa.
5. Se abrio PR de integracion final desde `development` hacia `main`.

## Distribucion por integrante
- Fermin: Home (`feature/fermin`)
- Alejandro: Catalogo (`feature/alejandro`)
- Hector: Producto (`feature/hector`)
- Pablo: Carrito (`feacture/pablo`)
- Maria Fernanda: Checkout (`feacture/mariafernanda`)

## Evidencia verificable
- Archivos de trazabilidad individuales en carpeta `trazabilidad`.
- Evidencia de integracion en historial de git de `development`.
- PR activo de entrega final:
  - https://github.com/4GeeksAcademy/proyectocolaborativo-html-hello/pull/1

## Resultado
Se completo la integracion de las 5 vistas con un flujo colaborativo ordenado, trazable y auditable, cumpliendo el objetivo tecnico y metodologico del ejercicio.

## Leccion de proceso
Para reducir riesgo de perdida de contexto tras desconexiones del workspace, se recomienda registrar el plan y avances en archivos versionados desde el inicio del trabajo (como en esta carpeta de trazabilidad).
