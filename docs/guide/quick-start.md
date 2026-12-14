# Primeiros passos

## 1. Confira a instalação

```sh
cm --version
cm --help
```

Os executáveis `cm` e `centralmacatuba` apontam para a mesma CLI.

## 2. Execute o diagnóstico local

```sh
cm doctor
cm doctor --fix
```

O diagnóstico verifica o runtime Node.js, a plataforma e o caminho/estado da configuração local. `doctor --fix` cria a configuração padrão apenas quando o arquivo ainda não existe.

## 3. Explore os grupos disponíveis

```sh
cm api --help
cm id --help
cm host --help
cm monitor --help
cm mcraft --help
cm wiki --help
cm forum --help
cm completion --help
cm update --help
cm integrations --help
```

O grupo `integrations` lista integrações conhecidas, modos de acesso e pré-requisitos; não representa uma verificação de disponibilidade em tempo real.

## 4. Saída estruturada

A opção global `--json` está disponível para comandos que implementam saída JSON:

```sh
cm --json doctor
cm --json status
cm --json monitor status
```

## 5. Autenticação

Consultas públicas podem funcionar sem autenticação. Para operações que exigem identidade, use CM ID:

```sh
cm id login
cm id whoami
cm id status
cm id logout
```

Consulte [CM ID](/integrations/cm-id) e [segurança](/security/credentials).
