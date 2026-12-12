# Clube do Saber

Site e aplicativo Android para estudar do 1º ao 9º ano do Ensino Fundamental. Desenvolvido por José Herbert Andrade Silva.

- Trilhas de Português, Matemática, Ciências, Geografia, História, Arte e Educação Física em todos os anos. Inglês vai do 6º ao 9º.
- Módulos de aula por matéria e ano com explicações por assunto e práticas guiadas. As aulas rápidas continuam com rodadas comentadas.
- Leitura em voz alta nos navegadores compatíveis. Progresso e revisão das questões erradas por ano, salvos no navegador.
- Links antigos de Português e Matemática levam ao conteúdo correspondente no 4º ano.

A seleção de assuntos tem como referência a [BNCC do Ensino Fundamental](https://basenacionalcomum.mec.gov.br/images/BNCC_20dez_site.pdf). Em **Assuntos da BNCC**, cada matéria tem seu índice de objetos de conhecimento e habilidades, com códigos e links para o documento oficial. O índice aplica a cada ano as habilidades de seu bloco quando a BNCC organiza o componente em blocos. Os módulos didáticos trabalham os eixos em conjunto.

## Dados curriculares

O índice em `data/bncc-reference.json` adapta os [dados abertos da BNCC compilados pela Profy](https://github.com/bncc-dev/bncc-dados/tree/main/dados/bncc-2018) (CC BY 4.0) a partir dos textos normativos e das planilhas do MEC. A adaptação mantém objetos de conhecimento, códigos, anos, objetivos e páginas de referência e agrupa os registros para navegação. Os módulos com explicações e atividades ficam nos arquivos `*-curriculum.ts`.

## Instalar o APK no Android

O APK requer Android 8.0 ou superior. Transfira `build/Clube-do-Saber.apk` para o celular e abra o arquivo. As aulas, exercícios e revisões ficam disponíveis offline. O progresso fica armazenado no aplicativo. Para consultar os links externos da BNCC, use o navegador do celular com internet.

Para gerar o APK em Linux, instale Node.js, JDK, Android SDK Platform 35 e Build Tools 35.0.0, além de `rsync`, `zip` e `openssl`. Defina `ANDROID_SDK_ROOT` com o caminho do SDK e execute:

```bash
npm ci
npm run build:apk
```

O processo assina o APK com uma chave local em `android/.signing/`. Guarde uma cópia privada dessa pasta e use a mesma chave nas próximas versões para atualizar o app mantendo o progresso.

## Usar o site no celular

Em um endereço HTTPS, o rodapé **Instalar no celular** explica como adicionar o site à tela inicial pelo Chrome no Android ou pelo Safari no iPhone. Essa versão carrega as aulas pela internet e salva o progresso no navegador.

## Executar localmente

```bash
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para verificar o projeto, execute `npm run lint` e `npm run build`.

O catálogo fica em `data/curriculum.ts`. As aulas e questões novas são organizadas nos arquivos `*-lessons.ts` e `*-units.ts`. O banco original do 4º ano está em `data/questions.ts` e `data/explanations.ts`.
