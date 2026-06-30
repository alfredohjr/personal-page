---
title: Getting Started with 3D on the Web
date: 2026-03-01
excerpt: Como construir experiências 3D interativas com React Three Fiber e Next.js.
tags:
  - three.js
  - react
  - 3d
published: true
---

Construir experiências 3D na web não precisa ser complicado. Com **Three.js** e **React Three Fiber** é possível declarar cenas WebGL complexas como componentes React normais.

## Por que React Three Fiber?

1. Arquitetura baseada em componentes
2. Acesso direto ao ecossistema Three.js
3. Otimizações de performance inclusas

## Exemplo básico

```jsx
import { Canvas } from "@react-three/fiber"
import { Sphere } from "@react-three/drei"

function App() {
  return (
    <Canvas>
      <ambientLight />
      <Sphere args={[1, 32, 32]} />
    </Canvas>
  )
}
```

> "Gerenciar cenas 3D fica tão fácil quanto gerenciar uma árvore React."

---

Esse é o setup que uso nesse próprio site na cena da home.
