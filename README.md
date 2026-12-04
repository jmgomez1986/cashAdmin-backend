## Proyecto CashAdmin con React Ypescript y Node.js del curso de Udemy Full Stack Node.js React TS NestJS Next.js Creando Proyectos

## Decisión de arquitectura: Sequelize core (no sequelize-typescript)

Se optó por utilizar **Sequelize core** en lugar de `sequelize-typescript` por los siguientes motivos:

- **Mantenimiento:** `sequelize-typescript` no recibe actualizaciones desde hace aproximadamente 3 años, mientras que Sequelize core está activamente mantenido.
- **Configuración:** Sequelize core no requiere decoradores de TypeScript ni flags como `experimentalDecorators` y `emitDecoratorMetadata` en `tsconfig.json`.
- **Estándar:** Es la librería oficial y recomendada para proyectos nuevos. Los conceptos (modelos, asociaciones, migraciones) son transferibles si en el futuro se usa otra variante.
- **Adaptación al curso:** Los ejemplos del curso usan `sequelize-typescript` (decoradores `@Table`, `@Column`, etc.), pero se adaptan a Sequelize core usando `db.define()` o `Model.init()`.

Esto evita depender de una librería abandonada y simplifica la configuración del proyecto.
