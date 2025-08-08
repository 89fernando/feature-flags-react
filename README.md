# 🏳️ Feature Flags Toggle System

Este projeto demonstra a implementação de **Feature Flags** com um sistema simples de **toggle** para ativar e desativar funcionalidades em tempo real.  
Ideal para projetos que precisam de **testes A/B**, lançamentos graduais e controle dinâmico de recursos sem necessidade de redeploy.

**Este projeto não tem o intuito de focar na interface, apenas na funcionalidade**

---

## 🚀 O que são Feature Flags?

Feature Flags (ou _feature toggles_) são chaves que controlam a visibilidade e o comportamento de funcionalidades no seu aplicativo.  
Com elas, você pode:

- Ativar ou desativar recursos **instantaneamente**.
- Realizar **testes A/B** com diferentes grupos de usuários.
- Lançar funcionalidades de forma **gradual e controlada**.
- Reduzir riscos em produção, permitindo **rollback instantâneo**.
- Manter código de funcionalidades em desenvolvimento **oculto para usuários finais**.

---

## ⚡ Vantagens de Usar Toggles

1. **Segurança em Deploys**
   - Lance código sem medo: mantenha funcionalidades desativadas até estar pronto.
2. **Testes A/B Simplificados**
   - Compare a performance de duas versões de uma funcionalidade em tempo real.
3. **Deploy Contínuo com Controle**
   - Combine com pipelines CI/CD para liberar recursos para públicos específicos.
4. **Rollback Instantâneo**
   - Problema detectado? Desative a flag e o recurso some para o usuário.
5. **Experimentos sem Impactar o Usuário**
   - Código experimental pode existir em produção sem afetar a experiência final.

---

## 🛠️ Tecnologias Usadas

- **React + TypeScript** — Base da aplicação.
- **Context API** — Gerenciamento de estado global das flags.
- **Tailwind CSS** — Estilização rápida e responsiva.
- **react-loading-skeleton** — Feedback visual enquanto dados carregam.

---

## 🧪 Como Executar

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```
