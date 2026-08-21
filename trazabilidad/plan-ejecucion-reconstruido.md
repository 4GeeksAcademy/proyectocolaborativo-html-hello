# Plan de ejecucion reconstruido (5 ramas, 5 desarrolladores, 5 vistas)

## Objetivo
Integrar una propuesta de ecommerce con 5 vistas HTML trabajadas en paralelo por 5 desarrolladores, centralizando la integracion en la rama `development` para luego promover a `main` mediante Pull Request.

## Alcance funcional
- `index.html` (Home)
- `catalogo.html` (Catalogo)
- `producto.html` (Detalle de producto)
- `carrito.html` (Carrito)
- `checkout.html` (Checkout)

## Estructura de ramas
- Rama base de integracion: `development`
- Ramas de trabajo por desarrollador:
  - `feature/fermin` -> Home
  - `feature/alejandro` -> Catalogo
  - `feature/hector` -> Producto
  - `feacture/pablo` -> Carrito
  - `feacture/mariafernanda` -> Checkout

Nota: Dos ramas usan el prefijo `feacture/` (con error tipografico) y aun asi forman parte del flujo real de integracion.

## Cronologia reconstruida

### Fase 0: Punto de partida
- Base tomada desde `main` (commit `a9b4fe4`) y creacion de una rama de integracion.

### Fase 1: Preparacion de base compartida en `development`
- Commit: `3bbc576`.
- Accion: se prepara una base reutilizable para las vistas ecommerce.
- Evidencia en trazabilidad (`trazabilidad/integracion.md`):
  - Creacion de `components/navbar.html`.
  - Creacion de `components/footer.html`.
  - Creacion de `assets/css/styles.css`.
  - Creacion de `assets/js/main.js`.

### Fase 2: Desarrollo paralelo por vista (1 commit por rama)

1. Home (Fermin)
- Rama: `feature/fermin`
- Commit: `411d42b`
- Mensaje: `feat(home): implementa vista de inicio responsive`
- Evidencia en trazabilidad (`trazabilidad/dev-fermin.md`): creacion de `index.html`.

2. Catalogo (Alejandro)
- Rama: `feature/alejandro`
- Commit: `816026f`
- Mensaje: `feat(catalogo): agrega vista con filtros y grid 4x5`
- Evidencia en trazabilidad (`trazabilidad/dev-alejandro.md`): creacion de `catalogo.html`.

3. Producto (Hector)
- Rama: `feature/hector`
- Commit: `bd927e4`
- Mensaje: `feat(producto): construye vista detalle en dos columnas`
- Evidencia en trazabilidad (`trazabilidad/dev-hector.md`): creacion de `producto.html`.

4. Carrito (Pablo)
- Rama: `feacture/pablo`
- Commit: `c455342`
- Mensaje: `feat(carrito): agrega vista completa con totalizacion`
- Evidencia en trazabilidad (`trazabilidad/dev-pablo.md`): creacion de `carrito.html`.

5. Checkout (Maria Fernanda)
- Rama: `feacture/mariafernanda`
- Commit: `a0bb377`
- Mensaje: `feat(checkout): agrega formulario de pago en 3 pasos`
- Evidencia en trazabilidad (`trazabilidad/dev-mariafernanda.md`): creacion de `checkout.html`.

### Fase 3: Integracion secuencial en `development`
Merges detectados en el historial (de mas antiguo a mas reciente):

1. `372326e` -> merge de `feature/fermin` (Home)
2. `a75324a` -> merge de `feature/alejandro` (Catalogo)
3. `a87e88a` -> merge de `feature/hector` (Producto)
4. `90cc74f` -> merge de `feacture/pablo` (Carrito)
5. `a3be7b0` -> merge de `feacture/mariafernanda` (Checkout)

Resultado: `development` queda con las 5 vistas integradas sobre la base comun.

### Fase 4: Preparacion de entrega
- PR activo reportado en el contexto:
  - Titulo: `feat: integrar 5 vistas ecommerce de development hacia main`
  - URL: https://github.com/4GeeksAcademy/proyectocolaborativo-html-hello/pull/1
- Objetivo de la fase: validar integracion final y promover `development` a `main`.

## Flujo operativo (resumen ejecutable)
1. Crear y estabilizar base comun en `development`.
2. Abrir 5 ramas de feature (una por vista y responsable).
3. En cada rama: sincronizar con `development`, construir la vista, documentar trazabilidad, commitear.
4. Integrar por tandas en `development` con merges controlados.
5. Verificar vistas y componentes compartidos.
6. Abrir PR `development -> main` para cierre del entregable.

## Evidencia utilizada para la reconstruccion
- Grafo de git con merges en `development`.
- Trazabilidad individual:
  - `trazabilidad/dev-fermin.md`
  - `trazabilidad/dev-alejandro.md`
  - `trazabilidad/dev-hector.md`
  - `trazabilidad/dev-pablo.md`
  - `trazabilidad/dev-mariafernanda.md`
- Trazabilidad de integracion:
  - `trazabilidad/integracion.md`

## Riesgos y lecciones
- Conviene estandarizar nombres de rama (`feature/*`) para evitar confusiones (`feacture/*`).
- Para prevenir perdida de contexto por desconexion, documentar el plan desde el inicio en un archivo versionado como este y actualizarlo por fase.
