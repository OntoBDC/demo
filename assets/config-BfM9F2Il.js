import{n as e,t}from"./browser-tmivFPXG.js";var n=`# The addresses the application talks to. Read through the config adapter.
server:
  # The server of Brasidata the person logs in to.
  url: https://api.brasidata.com
  # The client the application is registered as at the server is \`server.client_id\`: the application declares it in its
  # system.obdc, and \`ontobdc ddock --update\` copies it here. There is no default; the login fails without it.
  # The page where the person logs in; it sends the authorization code back to the application.
  login: https://api.brasidata.com/login
  # Where the authorization code is exchanged for the access token.
  token: https://api.brasidata.com/token
  # Where the profile of the person who logged in is read, with the access token.
  profile: https://api.brasidata.com/profile
  # The page of the account of the person at the server, which the status bar links to once they are logged in.
  account: https://api.brasidata.com/admin/
  # The containers of the server; the list is asked with the parameter list=true.
  containers: https://api.brasidata.com/cmd/ontobdc/container

# What a system overrides of the core: its \`override\` of \`system.obdc\` is copied here whole by \`ontobdc ddock --update\`, in place of this
# one, so a system that has an \`override\` has to say its \`runtime\`, its \`title\`, its \`subtitle\` and its \`metadata.description\` in it.
override:
  runtime: browser
  title: OntoBDC
  subtitle:
    en: The OntoBDC workspace.
    pt-BR: O ambiente de trabalho do OntoBDC.
    es-ES: El entorno de trabajo de OntoBDC.
  metadata:
    description:
      en: Try OntoBDC in your browser, on your own local folders.
      pt-BR: Experimente o OntoBDC no seu navegador, nas suas próprias pastas locais.
      es-ES: Prueba OntoBDC en tu navegador, en tus propias carpetas locales.
assistant:
  intent:
    # How close (the cosine, from 0 to 1) a message has to be to a way of asking for a command, or of greeting, to be taken
    # for it; a message no way comes this close to is not understood. Measured with multilingual-e5-small on the utterances
    # in pt-BR: the messages that meant a command came from 0.93 up, the ones that meant none (a recipe, a joke, the weather)
    # up to 0.90.
    minimumScore: 0.92
  # The tools of InfoBIM that a language model may call, and which of them it is told of for a message.
  tool:
    # How close (the cosine) the description of a tool, or another way it is said, has to be to a message for the tool to count as one the
    # message may mean. Measured with multilingual-e5-small on the 28 tools in pt-BR, en and es-ES, with 19 messages that meant a tool and 6
    # that meant none (a recipe, a joke, the weather): the tool meant came first in 15 of the 19 and among the first three in all 19, with
    # 0.85 to 1.00; what the messages that meant none came closest to was 0.81 to 0.90.
    minimumScore: 0.90
    # How many tools have to be that close for the descriptions to be enough. With fewer, the ways of asking for them that the usage ontology
    # has are consulted too, and each tool keeps the closer of the two.
    confident: 3
    # How many tools the model is told of: a small model reads a few well, and badly many.
    offered: 5
    # How many calls a turn may make, the ones refused and the ones written badly included: with more, the model is stopped.
    maxCalls: 4

# The texts the placeholders of the messages take, by name and then by language: \`lang.<name>.<language>\`. The
# application declares the ones that are its own in its system.obdc, and \`ontobdc ddock --update\` copies them here.
lang:
  applicationWelcome:
    en: to OntoBDC
    pt-BR: ao OntoBDC
    es-ES: a OntoBDC
  # What the application calls a container, with the articles it is used with: a message writes \`{kind}\` for the word, and \`{the_kind}\`,
  # \`{a_kind}\`, \`{of_the_kind}\`… for the word with the article it takes there, because the article follows the gender of the word. A
  # brand that calls it otherwise gives all of them in its own config. \`o\` is the vowel that ends the words that agree with it:
  # \`abert{o}\` is aberto, or aberta for a word of the other gender. A form with a capital (\`{The_kind}\`) and \`{KIND}\` come from these.
  containerKind:
    en:
      kind: container
      kinds: containers
      the_kind: the container
      the_kinds: the containers
      a_kind: a container
      of_the_kind: of the container
      in_the_kind: in the container
      to_the_kind: to the container
      by_the_kind: by the container
      no_kind: no container
      this_kind: this container
      in_this_kind: in this container
      o: ""
    pt-BR:
      kind: contêiner
      kinds: contêineres
      the_kind: o contêiner
      the_kinds: os contêineres
      a_kind: um contêiner
      of_the_kind: do contêiner
      in_the_kind: no contêiner
      to_the_kind: ao contêiner
      by_the_kind: pelo contêiner
      no_kind: nenhum contêiner
      this_kind: este contêiner
      in_this_kind: neste contêiner
      o: o
    es-ES:
      kind: contenedor
      kinds: contenedores
      the_kind: el contenedor
      the_kinds: los contenedores
      a_kind: un contenedor
      of_the_kind: del contenedor
      in_the_kind: en el contenedor
      to_the_kind: al contenedor
      by_the_kind: por el contenedor
      no_kind: ningún contenedor
      this_kind: este contenedor
      in_this_kind: en este contenedor
      o: o
  accessLocal:
    en: local
    pt-BR: local
    es-ES: local
`,r=`/assets/logo-system-O0vHocZU.png`,i={plain:`Onto`,colored:`BDC`,color:`#00c8e8`},a=Object.assign({}),o=Object.assign({}),s=e=>typeof e==`object`&&!!e&&!Array.isArray(e),c=e=>{let n=t(e);return s(n)?n:{}};function l(e,t){let n={...e};for(let[r,i]of Object.entries(t))n[r]=s(i)&&s(e[r])?l(e[r],i):i;return n}var u;function d(e){let t=e.override,n=s(t)?t.logo:void 0;if(n!==void 0){if(typeof n!=`string`||!n.trim())throw Error(`The config has no addon name at "override.logo".`);return n}}function f(e){let t=e.override,n=s(t)?t.command:void 0;if(n===void 0)return[];let r=Array.isArray(n)?n:[n];if(r.some(e=>typeof e!=`string`||!e.trim()))throw Error(`The config has no addon name at "override.command".`);return r}function p(e,t){let n=[...e].sort();if(t===void 0)return n;let r=`/addon/${t}/ddock/asset/config.yaml`,i=n.filter(e=>e.includes(r));if(i.length===0)throw Error(`The config asks for the addon "${t}", which has no ddock/asset/config.yaml.`);return[...n.filter(e=>!e.includes(r)),...i]}var m=c(n),h=d(m),g=f(m);function _(){if(u===void 0){let e=m;for(let t of p(Object.keys(a),h))e=l(e,c(a[t]));u=e}return u}function v(e){let t=_();for(let n of e.split(`.`))t=s(t)?t[n]:void 0;return t}function y(e,t){let n=v(e);if(n===void 0)return t;if(typeof n!=`string`||!n.trim())throw Error(`The config has no text at "${e}".`);return n}var b=class t{static text(e){let t=v(e);if(typeof t!=`string`||!t.trim())throw Error(`The config has no text at "${e}".`);return t}static application(){let e=v(`version`);if(e===void 0)return null;if(typeof e!=`string`||!e.trim())throw Error(`The config has no text at "version".`);let n=v(`name`);if(n===void 0)return{name:t.text(`override.title`),version:e};if(typeof n!=`string`||!n.trim())throw Error(`The config has no text at "name".`);return{name:n,version:e}}static localized(e,t){let n=v(e);if(!s(n))throw Error(`The config has no texts at "${e}".`);let r=n[t];if(typeof r!=`string`||!r.trim())throw Error(`The config has no text at "${e}.${t}".`);return r}static number(e){let t=v(e);if(typeof t!=`number`||!Number.isFinite(t))throw Error(`The config has no number at "${e}".`);return t}static lang(e,t){let n=v(`lang.${e}`);if(!s(n))throw Error(`The config has no texts at "lang.${e}".`);let r=n[t];if(typeof r!=`string`||!r.trim())throw Error(`The config has no text at "lang.${e}.${t}".`);return r}static noun(e,t,n,r){let i=v(`lang.${e}.${t}`);if(!s(i))throw Error(`The config has no forms at "lang.${e}.${t}".`);let a={};for(let o of n){let n=i[o];if(typeof n!=`string`||!n.trim()&&!r.includes(o))throw Error(`The config has no text at "lang.${e}.${t}.${o}".`);a[o]=n}return a}static url(e){let t=v(e);if(typeof t!=`string`||!t.trim())throw Error(`The config has no URL at "${e}".`);let n;try{n=new URL(t)}catch{throw Error(`The config has an invalid URL at "${e}".`)}if(n.protocol!==`https:`&&n.protocol!==`http:`)throw Error(`The config URL at "${e}" is not http or https.`);return t}static brand(){return{plain:y(`metadata.brand.plain`,i.plain),colored:y(`metadata.brand.colored`,i.colored),color:y(`metadata.brand.color`,i.color)}}static containerBody(){let t=v(`constraint`);if(t!==void 0&&!s(t))throw Error(`The config has "constraint" as something other than a mapping.`);let n=v(`machine_packages`);if(n!==void 0&&(!Array.isArray(n)||!n.every(e=>typeof e==`string`&&e.trim())))throw Error(`The config has "machine_packages" as something other than a list of package names.`);return e({constraint:t??{},machine_packages:n??[]})}static commandAddons(){return[...g]}static logo(){if(h===void 0)return r;let e=`/addon/${h}/ddock/asset/logo-system.png`,t=Object.keys(o).find(t=>t.includes(e));return t===void 0?r:o[t]}};export{b as t};