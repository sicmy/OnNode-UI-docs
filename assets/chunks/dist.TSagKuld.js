var Do=n=>{throw TypeError(n)};var no=(n,e,t)=>e.has(n)||Do("Cannot "+t);var Y=(n,e,t)=>(no(n,e,"read from private field"),t?t.call(n):e.get(n)),gi=(n,e,t)=>e.has(n)?Do("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),dt=(n,e,t,o)=>(no(n,e,"write to private field"),o?o.call(n,t):e.set(n,t),t),D=(n,e,t)=>(no(n,e,"access private method"),t);import{n as l,E as pt,i as m,a as v,A as d,b as c,t as y,j as hr,w as C}from"./property.CFuytzfs.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function b(n){return l({...n,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qo=(n,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(n,e,t),t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function O(n,e){return(t,o,r)=>{const i=s=>{var a;return((a=s.renderRoot)==null?void 0:a.querySelector(n))??null};return Qo(t,o,{get(){return i(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let pr;function ur(n){return(e,t)=>Qo(e,t,{get(){return(this.renderRoot??pr??(pr=document.createDocumentFragment())).querySelectorAll(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Be={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Yi=n=>(...e)=>({_$litDirective$:n,values:e});let Gi=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,o){this._$Ct=e,this._$AM=t,this._$Ci=o}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const g=Yi(class extends Gi{constructor(n){var e;if(super(n),n.type!==Be.ATTRIBUTE||n.name!=="class"||((e=n.strings)==null?void 0:e.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(n){return" "+Object.keys(n).filter(e=>n[e]).join(" ")+" "}update(n,[e]){var o,r;if(this.st===void 0){this.st=new Set,n.strings!==void 0&&(this.nt=new Set(n.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!((o=this.nt)!=null&&o.has(i))&&this.st.add(i);return this.render(e)}const t=n.element.classList;for(const i of this.st)i in e||(t.remove(i),this.st.delete(i));for(const i in e){const s=!!e[i];s===this.st.has(i)||(r=this.nt)!=null&&r.has(i)||(s?(t.add(i),this.st.add(i)):(t.remove(i),this.st.delete(i)))}return pt}}),ue=n=>{queueMicrotask(()=>n.requestUpdate())},w=m`
  :host {
    box-sizing: border-box;
    font-family: var(--onn-font-family);
    font-size: var(--onn-font-size);
    line-height: var(--onn-line-height);
    letter-spacing: var(--onn-letter-spacing);
  }
  :host([hidden]) {
    display: none !important;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
`;var Z=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ie;let F=(Ie=class extends v{constructor(){super(),this.variant="solid-primary",this.size="sm",this.shape="default",this.disabled=!1,this.loading=!1,this.type="button",this.name="",this.value="",this.label="",this.popup="",this.expanded=!1,this.hasIcon=!1,this.hasIconEnd=!1,this.hasLabel=!0,this.formDisabled=!1,this.handleSlotChange=e=>{this.syncSlot(e.target)},this.handleClick=e=>{if(this.blocked){e.preventDefault(),e.stopImmediatePropagation();return}const t=this.internals.form;t&&(this.type==="submit"?(this.internals.setFormValue(this.name?this.value:null),t.requestSubmit(),this.internals.setFormValue(null)):this.type==="reset"&&t.reset())},this.internals=this.attachInternals(),this.addEventListener("click",this.handleClick,{capture:!0})}static get observedAttributes(){return[...super.observedAttributes,"aria-label"]}attributeChangedCallback(e,t,o){super.attributeChangedCallback(e,t,o),e==="aria-label"&&this.requestUpdate()}get form(){return this.internals.form}formDisabledCallback(e){this.formDisabled=e,ue(this)}get blocked(){return this.disabled||this.formDisabled||this.loading}firstUpdated(){for(const e of this.renderRoot.querySelectorAll("slot"))this.syncSlot(e)}render(){const e=this.label||this.getAttribute("aria-label");return c`
      <button
        part="base"
        class=${g({"no-label":!this.hasLabel,busy:this.loading,"is-disabled":this.disabled||this.formDisabled})}
        type="button"
        ?disabled=${this.blocked}
        aria-busy=${this.loading?"true":d}
        aria-label=${e||d}
        aria-haspopup=${this.popup||d}
        aria-expanded=${this.popup?String(this.expanded):d}
      >
        <span
          part="icon"
          class=${g({icon:!0,"icon-start":!0,empty:!this.hasIcon})}
        >
          <slot name="icon" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <span part="label" class=${g({label:!0,empty:!this.hasLabel})}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
        <span
          part="icon-end"
          class=${g({icon:!0,"icon-end":!0,empty:!this.hasIconEnd})}
        >
          <slot name="icon-end" @slotchange=${this.handleSlotChange}></slot>
        </span>
        ${this.loading?c`<span class="spinner" aria-hidden="true"></span>`:d}
      </button>
    `}syncSlot(e){const t=e.assignedNodes({flatten:!0}).some(o=>{var r;return o.nodeType===Node.ELEMENT_NODE||!!((r=o.textContent)!=null&&r.trim())});e.name==="icon"?this.hasIcon=t:e.name==="icon-end"?this.hasIconEnd=t:this.hasLabel=t}},Ie.formAssociated=!0,Ie.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Ie.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      :host([disabled]),
      :host([loading]) {
        pointer-events: none;
      }

      button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        margin: 0;
        padding: 0 0.5rem;
        border: 1px solid transparent;
        border-radius: var(--onn-radius);
        background: none;
        color: inherit;
        font: inherit;
        font-weight: 500;
        line-height: 1.2;
        letter-spacing: inherit;
        white-space: nowrap;
        cursor: pointer;
        appearance: none;
        transition:
          background-color var(--onn-duration),
          color var(--onn-duration),
          border-color var(--onn-duration);
      }
      button.is-disabled {
        cursor: not-allowed;
      }
      button:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 크기 · 모서리 ---- */
      :host([size='sm']) button {
        height: var(--onn-control-height-sm);
        min-width: var(--onn-button-min-width, 60px);
      }
      :host([size='md']) button {
        height: var(--onn-control-height-md);
        min-width: var(--onn-button-min-width, 80px);
      }
      :host([size='xs']) button {
        height: auto;
        min-width: var(--onn-button-min-width, 0);
        padding: 2px 4px;
      }
      :host([shape='pill']) button {
        min-width: var(--onn-button-min-width, 0);
        padding-inline: 0.75rem;
        border-radius: var(--onn-radius-pill);
      }

      /* ---- 변형 ---- */
      :host([variant='solid-primary']) button {
        background: var(--onn-color-primary);
        color: var(--onn-color-primary-fg);
      }
      :host([variant='solid-primary']) button:hover,
      :host([variant='solid-primary']) button:active {
        background: var(--onn-color-primary-hover);
      }

      :host([variant='solid-gray']) button {
        background: var(--onn-color-neutral);
        color: var(--onn-color-neutral-fg);
      }
      :host([variant='solid-gray']) button:hover,
      :host([variant='solid-gray']) button:active {
        background: var(--onn-color-neutral-hover);
      }

      :host([variant='line-basic']) button {
        border-color: var(--onn-color-border-control);
        background: var(--onn-color-surface);
        color: var(--onn-color-muted-fg);
      }
      :host([variant='line-basic']) button:hover,
      :host([variant='line-basic']) button:active {
        background: var(--onn-color-surface-hover);
        color: var(--onn-color-fg);
      }

      :host([variant='line-primary']) button {
        border-color: var(--onn-color-primary);
        background: var(--onn-color-surface);
        color: var(--onn-color-primary);
      }
      :host([variant='line-primary']) button:hover,
      :host([variant='line-primary']) button:active {
        background: var(--onn-color-surface-hover);
      }

      :host([variant='text']) button {
        min-width: var(--onn-button-min-width, 0);
        padding-inline: 0.25rem;
        color: var(--onn-color-fg);
        font-weight: 400;
      }
      :host([variant='text']) button:hover,
      :host([variant='text']) button:active {
        color: var(--onn-color-primary);
      }

      /* 상태 변형: 배경에 글자색을 섞어 hover 를 만든다 — 버튼 글자와의 대비가 늘기만 한다 */
      :host([variant='solid-danger']) button {
        --_status: var(--onn-color-danger);
      }
      :host([variant='solid-success']) button {
        --_status: var(--onn-color-success);
      }
      :host([variant='solid-warning']) button {
        --_status: var(--onn-color-warning);
      }
      :host(:is([variant='solid-danger'], [variant='solid-success'], [variant='solid-warning'])) button {
        background: var(--_status);
        color: var(--onn-color-primary-fg);
      }
      :host(:is([variant='solid-danger'], [variant='solid-success'], [variant='solid-warning'])) button:hover,
      :host(:is([variant='solid-danger'], [variant='solid-success'], [variant='solid-warning'])) button:active {
        background: color-mix(in srgb, var(--_status) 85%, var(--onn-color-fg));
      }

      /* ---- 비활성 (변형 규칙보다 뒤에 둔다). 처리 중에는 변형의 색을 그대로 둔다 ---- */
      :host([variant]) button.is-disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      :host([variant='text']) button.is-disabled {
        border-color: transparent;
        background: none;
      }

      /* ---- 아이콘 · 글자 ---- */
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.125rem;
        height: 1.125rem;
        font-size: 1rem;
        line-height: 1.125rem;
      }
      .icon-start {
        margin-inline-end: var(--onn-space-1-5);
      }
      .icon-end {
        margin-inline-start: var(--onn-space-1-5);
      }
      .icon.empty,
      .label.empty {
        display: none;
      }
      .no-label .icon {
        margin: 0;
      }
      .icon ::slotted(svg) {
        width: 0.875rem;
        height: 0.875rem;
      }

      /* ---- 처리 중: 내용은 자리를 지킨 채 가리고, 돌아가는 표시를 가운데에 겹친다 (너비가 변하지 않는다) ---- */
      .busy .icon,
      .busy .label {
        opacity: 0;
      }
      .spinner {
        position: absolute;
        inset: 0;
        width: 0.75rem;
        height: 0.75rem;
        margin: auto;
        border: 2px solid currentColor;
        border-top-color: transparent;
        border-radius: 50%;
        animation: onn-button-spin 0.8s linear infinite;
      }
      @keyframes onn-button-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `],Ie);Z([l({reflect:!0})],F.prototype,"variant",void 0);Z([l({reflect:!0})],F.prototype,"size",void 0);Z([l({reflect:!0})],F.prototype,"shape",void 0);Z([l({type:Boolean,reflect:!0})],F.prototype,"disabled",void 0);Z([l({type:Boolean,reflect:!0})],F.prototype,"loading",void 0);Z([l()],F.prototype,"type",void 0);Z([l({reflect:!0})],F.prototype,"name",void 0);Z([l()],F.prototype,"value",void 0);Z([l()],F.prototype,"label",void 0);Z([l()],F.prototype,"popup",void 0);Z([l({type:Boolean})],F.prototype,"expanded",void 0);Z([b()],F.prototype,"hasIcon",void 0);Z([b()],F.prototype,"hasIconEnd",void 0);Z([b()],F.prototype,"hasLabel",void 0);Z([b()],F.prototype,"formDisabled",void 0);F=Z([y("onn-button")],F);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const le=n=>n??d;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:fr}=hr,_o=n=>n,vr=n=>n.strings===void 0,Ao=()=>document.createComment(""),mi=(n,e,t)=>{var i;const o=n._$AA.parentNode,r=e===void 0?n._$AB:e._$AA;if(t===void 0){const s=o.insertBefore(Ao(),r),a=o.insertBefore(Ao(),r);t=new fr(s,a,n,n.options)}else{const s=t._$AB.nextSibling,a=t._$AM,h=a!==n;if(h){let u;(i=t._$AQ)==null||i.call(t,n),t._$AM=n,t._$AP!==void 0&&(u=n._$AU)!==a._$AU&&t._$AP(u)}if(s!==r||h){let u=t._$AA;for(;u!==s;){const p=_o(u).nextSibling;_o(o).insertBefore(u,r),u=p}}}return t},ct=(n,e,t=n)=>(n._$AI(e,t),n),br={},Yo=(n,e=br)=>n._$AH=e,gr=n=>n._$AH,so=n=>{n._$AR(),n._$AA.remove()};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ye=Yi(class extends Gi{constructor(n){if(super(n),n.type!==Be.PROPERTY&&n.type!==Be.ATTRIBUTE&&n.type!==Be.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!vr(n))throw Error("`live` bindings can only contain a single expression")}render(n){return n}update(n,[e]){if(e===pt||e===d)return e;const t=n.element,o=n.name;if(n.type===Be.PROPERTY){if(e===t[o])return pt}else if(n.type===Be.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(o))return pt}else if(n.type===Be.ATTRIBUTE&&t.getAttribute(o)===e+"")return pt;return Yo(n),e}});var T=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},qe;let I=(qe=class extends v{constructor(){super(),this.value="",this.type="text",this.name="",this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.align="left",this.invalid=!1,this.label="",this.description="",this.autocomplete="off",this.inputMode="",this.formDisabled=!1,this.committed="",this.fromUser=!1,this.handleInput=()=>{this.inner.value!==this.value&&(this.fromUser=!0,this.value=this.inner.value)},this.commit=()=>{this.value!==this.committed&&(this.committed=this.value,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0})))},this.handleKeydown=e=>{var t;e.key==="Enter"&&(e.isComposing||e.keyCode===229||(this.commit(),(t=this.form)==null||t.requestSubmit()))},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}focus(e){var t;(t=this.inner)==null||t.focus(e)}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=this.getAttribute("value")??""}get blocked(){return this.disabled||this.formDisabled}get accessibleName(){if(this.label)return this.label;const e=this.getAttribute("aria-label");return e||[...this.internals.labels].map(o=>{var r;return((r=o.textContent)==null?void 0:r.trim())??""}).filter(Boolean).join(" ")||void 0}willUpdate(e){e.has("value")&&(this.fromUser||(this.committed=this.value),this.fromUser=!1)}updated(){this.internals.setFormValue(this.value),this.required&&this.value===""?this.internals.setValidity({valueMissing:!0},"필수 입력 항목입니다.",this.inner):this.internals.setValidity({})}render(){return c`
      <input
        part="base"
        class=${g({"is-invalid":this.invalid})}
        type=${this.type}
        .value=${ye(this.value)}
        placeholder=${this.placeholder||d}
        maxlength=${le(this.maxlength)}
        autocomplete=${this.autocomplete}
        inputmode=${this.inputMode||d}
        ?disabled=${this.blocked}
        ?readonly=${this.readonly}
        ?required=${this.required}
        aria-label=${le(this.accessibleName)}
        aria-invalid=${this.invalid?"true":d}
        aria-describedby=${this.description?"description":d}
        @input=${this.handleInput}
        @change=${this.commit}
        @blur=${this.commit}
        @keydown=${this.handleKeydown}
      />
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},qe.formAssociated=!0,qe.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},qe.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-input-width, 160px);
        vertical-align: middle;
      }

      input {
        display: block;
        width: 100%;
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
        appearance: none;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) input {
        height: var(--onn-control-height-md);
      }
      :host([align='right']) input {
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      input::placeholder {
        color: var(--onn-color-muted-fg);
        opacity: 1;
      }
      /* 지우기(X) 버튼은 첫 판에 없다 — 브라우저가 search 에 붙이는 것도 숨긴다 */
      input::-webkit-search-cancel-button,
      input::-webkit-search-decoration {
        appearance: none;
      }
      input:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      input:read-only {
        background: var(--onn-color-surface-header);
      }
      input.is-invalid {
        border-color: var(--onn-color-danger);
      }
      input:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],qe);T([l()],I.prototype,"value",void 0);T([l()],I.prototype,"type",void 0);T([l({reflect:!0})],I.prototype,"name",void 0);T([l()],I.prototype,"placeholder",void 0);T([l({type:Boolean,reflect:!0})],I.prototype,"disabled",void 0);T([l({type:Boolean,reflect:!0})],I.prototype,"readonly",void 0);T([l({type:Boolean,reflect:!0})],I.prototype,"required",void 0);T([l({type:Number})],I.prototype,"maxlength",void 0);T([l({reflect:!0})],I.prototype,"size",void 0);T([l({reflect:!0})],I.prototype,"align",void 0);T([l({type:Boolean,reflect:!0})],I.prototype,"invalid",void 0);T([l()],I.prototype,"label",void 0);T([l()],I.prototype,"description",void 0);T([l()],I.prototype,"autocomplete",void 0);T([l({attribute:"inputmode"})],I.prototype,"inputMode",void 0);T([b()],I.prototype,"formDisabled",void 0);T([O("input")],I.prototype,"inner",void 0);I=T([y("onn-input")],I);var wt=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},jt;let it=(jt=class extends v{constructor(){super(...arguments),this.label="",this.required=!1,this.help="",this.error="",this.layout="top",this.hideLabel=!1,this.syncControl=()=>{const e=this.control;e&&(e.label=this.label,e.invalid=this.error!=="",e.description=this.error||this.help,e.required=this.required)},this.focusControl=()=>{var e;(e=this.control)==null||e.focus()}}get control(){const e=this.renderRoot.querySelector("slot");return e==null?void 0:e.assignedElements({flatten:!0})[0]}updated(){this.syncControl()}render(){const e=this.error||this.help;return c`
      <div class="field">
        <!-- 보이는 라벨은 화면낭독기에서 숨긴다: 같은 글이 컨트롤의 접근성 이름으로 넘어가므로 두 번 읽히지 않게 한다 -->
        <span part="label" class="label" aria-hidden="true" @click=${this.focusControl}
          >${this.label}${this.required?c`<span class="required">*</span>`:d}</span
        >
        <slot @slotchange=${this.syncControl}></slot>
        <div
          part="message"
          class=${g({message:!0,"is-error":this.error!=="","is-empty":e===""})}
          aria-live="polite"
        >
          ${e}
        </div>
      </div>
    `}},jt.styles=[w,m`
      :host {
        display: block;
      }

      /* 라벨 · 컨트롤 · 문구를 격자에 놓는다. 컨트롤 칸이 남는 너비를 모두 차지한다. */
      .field {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
      }
      :host([layout='left']) .field {
        grid-template-columns: var(--onn-field-label-width, 64px) minmax(0, 1fr);
        column-gap: var(--onn-space-1-5);
        align-items: center;
      }
      :host([layout='left'][hide-label]) .field {
        grid-template-columns: minmax(0, 1fr);
      }

      .label {
        color: var(--onn-color-muted-fg);
        font-weight: 500;
        cursor: default;
        margin-bottom: 2px;
      }
      :host([layout='left']) .label {
        margin-bottom: 0;
        text-align: right;
      }
      :host([hide-label]) .label {
        display: none;
      }
      .required {
        margin-inline-start: var(--onn-space-1);
        color: var(--onn-color-danger);
      }

      ::slotted(*) {
        width: 100%;
        min-width: 0;
      }

      .message {
        color: var(--onn-color-muted-fg);
        margin-top: 2px;
        font-size: var(--onn-font-size-caption);
        line-height: 1rem;
      }
      :host([layout='left']) .message {
        grid-column: 2;
      }
      :host([layout='left'][hide-label]) .message {
        grid-column: 1;
      }
      .message.is-error {
        color: var(--onn-color-danger);
      }
      /* 문구가 없으면 자리를 차지하지 않는다. 알림 영역(aria-live)은 문서에 남겨 둔다. */
      .message.is-empty {
        height: 0;
        margin: 0;
        overflow: hidden;
      }
    `],jt);wt([l()],it.prototype,"label",void 0);wt([l({type:Boolean,reflect:!0})],it.prototype,"required",void 0);wt([l()],it.prototype,"help",void 0);wt([l()],it.prototype,"error",void 0);wt([l({reflect:!0})],it.prototype,"layout",void 0);wt([l({type:Boolean,reflect:!0,attribute:"hide-label"})],it.prototype,"hideLabel",void 0);it=wt([y("onn-field")],it);const xt=n=>[...n.children].filter(e=>e instanceof HTMLOptionElement).map(e=>({value:e.value,label:e.text,disabled:e.disabled})),$t=(n,e)=>{const t=new MutationObserver(e);return t.observe(n,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["value","disabled"]}),t};var se=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const mr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`,yr=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown","Enter","F4"]);var Te;let G=(Te=class extends v{constructor(){super(),this.value="",this.name="",this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.invalid=!1,this.label="",this.description="",this.options=[],this.childItems=[],this.formDisabled=!1,this.readChildren=()=>{this.childItems=xt(this)},this.handleChange=()=>{const e=this.items[this.inner.selectedIndex-1];if(!e||this.blocked||this.readonly){this.syncSelection();return}e.value!==this.value&&(this.value=e.value,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0})))},this.handleKeydown=e=>{!this.readonly||e.ctrlKey||e.metaKey||(yr.has(e.key)||e.key.length===1)&&e.preventDefault()},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e}formResetCallback(){this.value=this.getAttribute("value")??""}get blocked(){return this.disabled||this.formDisabled}get items(){return this.options.length>0?this.options:this.childItems}get selectedIndex(){return this.items.findIndex(e=>e.value===this.value)}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}syncSelection(){this.inner.selectedIndex=this.selectedIndex+1}updated(){this.syncSelection(),this.internals.setFormValue(this.value),this.required&&this.value===""?this.internals.setValidity({valueMissing:!0},"필수 선택 항목입니다.",this.inner):this.internals.setValidity({})}render(){return c`
      <span class="wrap">
        <select
          part="base"
          class=${g({"is-empty":this.selectedIndex<0,"is-readonly":this.readonly,"is-invalid":this.invalid})}
          ?disabled=${this.blocked}
          ?required=${this.required}
          aria-label=${le(this.accessibleName)}
          aria-invalid=${this.invalid?"true":d}
          aria-readonly=${this.readonly?"true":d}
          aria-describedby=${this.description?"description":d}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        >
          <option value="" disabled hidden>${this.placeholder}</option>
          ${this.items.map(e=>c`<option value=${e.value} ?disabled=${e.disabled??!1}>${e.label}</option>`)}
        </select>
        <span class="chevron" aria-hidden="true">${mr}</span>
      </span>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},Te.formAssociated=!0,Te.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Te.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-select-width, 160px);
        vertical-align: middle;
      }

      .wrap {
        position: relative;
        display: block;
      }

      select {
        display: block;
        width: 100%;
        height: var(--onn-control-height-sm);
        margin: 0;
        /* 오른쪽은 화살표 자리 */
        padding: 0 1.375rem 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        appearance: none;
        opacity: 1;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) select {
        height: var(--onn-control-height-md);
      }
      select:focus {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }
      /* 펼친 목록은 브라우저가 그린다. 글자색과 바탕색만 맞춘다 */
      option {
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
      }

      .chevron {
        position: absolute;
        top: 0;
        right: 0.3125rem;
        display: inline-flex;
        align-items: center;
        height: 100%;
        color: var(--onn-color-muted-fg);
        pointer-events: none;
      }
      .chevron svg {
        width: 0.875rem;
        height: 0.875rem;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 선택 없음 → 읽기 전용 → 오류 → 비활성 ---- */
      select.is-empty {
        color: var(--onn-color-muted-fg);
      }
      select.is-readonly {
        background: var(--onn-color-surface-header);
        /* 눌러도 목록이 열리지 않는다. 포커스는 호스트가 넘겨준다 (delegatesFocus) */
        pointer-events: none;
      }
      select.is-readonly + .chevron {
        display: none;
      }
      select.is-invalid {
        border-color: var(--onn-color-danger);
      }
      select:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
      select:disabled + .chevron {
        color: var(--onn-color-disabled-fg);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Te);se([l()],G.prototype,"value",void 0);se([l({reflect:!0})],G.prototype,"name",void 0);se([l()],G.prototype,"placeholder",void 0);se([l({type:Boolean,reflect:!0})],G.prototype,"disabled",void 0);se([l({type:Boolean,reflect:!0})],G.prototype,"readonly",void 0);se([l({type:Boolean,reflect:!0})],G.prototype,"required",void 0);se([l({reflect:!0})],G.prototype,"size",void 0);se([l({type:Boolean,reflect:!0})],G.prototype,"invalid",void 0);se([l()],G.prototype,"label",void 0);se([l()],G.prototype,"description",void 0);se([l({attribute:!1})],G.prototype,"options",void 0);se([b()],G.prototype,"childItems",void 0);se([b()],G.prototype,"formDisabled",void 0);se([O("select")],G.prototype,"inner",void 0);G=se([y("onn-select")],G);var fe=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Go=(n,e)=>C`<svg class=${n} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d=${e}/></svg>`,wr=Go("check","M20 6 9 17l-5-5"),xr=Go("dash","M5 12h14");var Fe;let ie=(Fe=class extends v{constructor(){super(),this.checked=!1,this.indeterminate=!1,this.value="on",this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.invalid=!1,this.label="",this.description="",this.hasText=!1,this.formDisabled=!1,this.handleSlotChange=e=>{const t=e.target.assignedNodes({flatten:!0});this.hasText=t.some(o=>o.nodeType===Node.ELEMENT_NODE||(o.textContent??"").trim()!=="")},this.handleClick=e=>{this.readonly&&e.preventDefault()},this.handleChange=()=>{if(this.blocked||this.readonly){this.inner.checked=this.checked;return}this.checked=this.inner.checked,this.indeterminate=!1,this.dispatchEvent(new CustomEvent("onn-change",{detail:{checked:this.checked},bubbles:!0,composed:!0}))},this.internals=this.attachInternals()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.checked=this.hasAttribute("checked")}get blocked(){return this.disabled||this.formDisabled}updated(){this.internals.setFormValue(this.checked?this.value:null),this.required&&!this.checked?this.internals.setValidity({valueMissing:!0},"필수 선택 항목입니다.",this.inner):this.internals.setValidity({})}render(){return c`
      <label
        class=${g({base:!0,"is-readonly":this.readonly,"is-blocked":this.blocked})}
      >
        <input
          type="checkbox"
          class=${g({"is-readonly":this.readonly,"is-invalid":this.invalid})}
          .checked=${ye(this.checked)}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.blocked}
          ?required=${this.required}
          aria-label=${!this.hasText&&this.label?this.label:d}
          aria-invalid=${this.invalid?"true":d}
          aria-readonly=${this.readonly?"true":d}
          aria-describedby=${this.description?"description":d}
          @click=${this.handleClick}
          @change=${this.handleChange}
        />
        <span part="control" class="box" aria-hidden="true">${wr}${xr}</span>
        <span part="label" class="text" ?hidden=${!this.hasText}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </label>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},Fe.formAssociated=!0,Fe.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Fe.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .base {
        position: relative;
        /* 호스트가 내용보다 크면 그 상자를 다 채운다: 빈 자리를 눌러도 눌린다 */
        flex: 1 1 auto;
        align-self: stretch;
        /* 글자가 몇 줄이든 한 덩어리로 위아래 가운데에 둔다 (flex 는 한 줄 안에서만 맞춘다) */
        display: grid;
        grid-auto-flow: column;
        justify-content: start;
        align-content: center;
        align-items: start;
        gap: var(--onn-space-1);
        color: var(--onn-color-fg);
        cursor: pointer;
      }
      .base.is-readonly {
        cursor: default;
      }
      .base.is-blocked {
        cursor: not-allowed;
      }

      /* 실제 input 은 상자 위에 투명하게 겹쳐 둔다 (포커스 · 화면낭독기의 위치) */
      input {
        position: absolute;
        /* 누르는 자리가 아니라 내용의 첫 칸을 기준으로 놓는다 */
        grid-area: 1 / 1;
        top: 0.125rem;
        left: 0;
        width: 0.875rem;
        height: 0.875rem;
        margin: 0;
        opacity: 0;
        cursor: inherit;
      }

      .box {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 0.875rem;
        height: 0.875rem;
        /* 글자 한 줄(18px)의 가운데에 오게 한다 */
        margin-top: 0.125rem;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius-sm);
        background: var(--onn-color-surface);
        color: var(--onn-color-primary-fg);
        transition:
          background-color var(--onn-duration),
          border-color var(--onn-duration);
      }
      .box svg {
        display: none;
        width: 0.625rem;
        height: 0.625rem;
      }
      .text[hidden] {
        display: none;
      }

      input:checked ~ .box,
      input:indeterminate ~ .box {
        border-color: var(--onn-color-primary);
        background: var(--onn-color-primary);
      }
      /* 크로미움은 일부 선택이면 :checked 로 보지 않지만 다른 브라우저는 둘 다로 본다 — :not 을 빼지 않는다 */
      input:checked:not(:indeterminate) ~ .box .check,
      input:indeterminate ~ .box .dash {
        display: block;
      }
      input:focus-visible ~ .box {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      input.is-readonly ~ .box {
        border-color: var(--onn-color-border-control);
        background: var(--onn-color-surface-header);
        color: var(--onn-color-fg);
      }
      input.is-invalid ~ .box {
        border-color: var(--onn-color-danger);
      }
      input:disabled ~ .box {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      input:disabled ~ .text {
        color: var(--onn-color-disabled-fg);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Fe);fe([l({type:Boolean})],ie.prototype,"checked",void 0);fe([l({type:Boolean})],ie.prototype,"indeterminate",void 0);fe([l()],ie.prototype,"value",void 0);fe([l({reflect:!0})],ie.prototype,"name",void 0);fe([l({type:Boolean,reflect:!0})],ie.prototype,"disabled",void 0);fe([l({type:Boolean,reflect:!0})],ie.prototype,"readonly",void 0);fe([l({type:Boolean,reflect:!0})],ie.prototype,"required",void 0);fe([l({type:Boolean,reflect:!0})],ie.prototype,"invalid",void 0);fe([l()],ie.prototype,"label",void 0);fe([l()],ie.prototype,"description",void 0);fe([b()],ie.prototype,"hasText",void 0);fe([b()],ie.prototype,"formDisabled",void 0);fe([O("input")],ie.prototype,"inner",void 0);ie=fe([y("onn-checkbox")],ie);var ve=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const $r=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);var ut;let oe=(ut=class extends v{constructor(){super(),this.value="",this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.invalid=!1,this.label="",this.description="",this.options=[],this.orientation="horizontal",this.variant="radio",this.childItems=[],this.formDisabled=!1,this.readChildren=()=>{this.childItems=xt(this)},this.handleClick=e=>{this.readonly&&e.preventDefault()},this.handleKeydown=e=>{this.readonly&&$r.has(e.key)&&e.preventDefault()},this.handleChange=e=>{const t=e.target,o=this.items[Number(t.dataset.index)];if(!o||o.disabled||this.blocked||this.readonly){this.requestUpdate();return}o.value!==this.value&&(this.value=o.value,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0})))},this.internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}focus(e){var o;const t=this.radios.filter(r=>!r.disabled);(o=t.find(r=>r.checked)??t[0])==null||o.focus(e)}formDisabledCallback(e){this.formDisabled=e}formResetCallback(){this.value=this.getAttribute("value")??""}get blocked(){return this.disabled||this.formDisabled}get items(){return this.options.length>0?this.options:this.childItems}get radios(){return[...this.renderRoot.querySelectorAll("input")]}updated(){this.internals.setFormValue(this.value),this.required&&this.value===""?this.internals.setValidity({valueMissing:!0},"필수 선택 항목입니다.",this.radios[0]):this.internals.setValidity({})}render(){const e=this.items,t=e.findIndex(r=>r.value===this.value),o=this.orientation==="vertical"&&this.variant!=="segmented";return c`
      <div
        part="base"
        class=${g({group:!0,"is-readonly":this.readonly,"is-invalid":this.invalid})}
        role="radiogroup"
        aria-label=${this.label||d}
        aria-orientation=${o?"vertical":d}
        aria-invalid=${this.invalid?"true":d}
        aria-required=${this.required?"true":d}
        aria-readonly=${this.readonly?"true":d}
        aria-describedby=${this.description?"description":d}
        @click=${this.handleClick}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      >
        ${e.map((r,i)=>{const s=this.blocked||(r.disabled??!1);return c`
            <label class=${g({item:!0,"is-blocked":s})}>
              <input
                type="radio"
                name="group"
                data-index=${i}
                .checked=${ye(i===t)}
                ?disabled=${s}
              />
              <span part="control" class="circle" aria-hidden="true"></span>
              <span part="label" class="text">${r.label}</span>
            </label>
          `})}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},ut.formAssociated=!0,ut.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .group {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: var(--onn-space-1) var(--onn-space-3);
      }
      :host([orientation='vertical']) .group {
        flex-direction: column;
        flex-wrap: nowrap;
      }

      .item {
        position: relative;
        display: inline-flex;
        align-items: flex-start;
        gap: var(--onn-space-1);
        color: var(--onn-color-fg);
        cursor: pointer;
      }
      .group.is-readonly .item {
        cursor: default;
      }
      /* 비활성이 읽기 전용보다 우선한다 */
      .group .item.is-blocked {
        cursor: not-allowed;
      }

      /* 실제 input 은 동그라미 위에 투명하게 겹쳐 둔다 (포커스 · 화면낭독기의 위치) */
      input {
        position: absolute;
        top: 0.125rem;
        left: 0;
        width: 0.875rem;
        height: 0.875rem;
        margin: 0;
        opacity: 0;
        cursor: inherit;
      }

      .circle {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 0.875rem;
        height: 0.875rem;
        /* 글자 한 줄(18px)의 가운데에 오게 한다 */
        margin-top: 0.125rem;
        border: 1px solid var(--onn-color-border-control);
        border-radius: 50%;
        background: var(--onn-color-surface);
        color: var(--onn-color-primary);
        transition: border-color var(--onn-duration);
      }
      .circle::after {
        display: none;
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 50%;
        background: currentColor;
        content: '';
      }
      input:checked ~ .circle {
        border-color: var(--onn-color-primary);
      }
      input:checked ~ .circle::after {
        display: block;
      }
      input:focus-visible ~ .circle {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      .group.is-readonly .circle {
        border-color: var(--onn-color-border-control);
        background: var(--onn-color-surface-header);
        color: var(--onn-color-fg);
      }
      .group.is-invalid .circle {
        border-color: var(--onn-color-danger);
      }
      .group input:disabled ~ .circle {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      input:disabled ~ .text {
        color: var(--onn-color-disabled-fg);
      }

      /* ---- 버튼 줄 모양 (variant="segmented"): 늘 가로 한 줄, 조각은 이어 붙는다 ---- */
      :host([variant='segmented']) .group {
        flex-direction: row;
        flex-wrap: nowrap;
        gap: 0;
      }
      :host([variant='segmented']) .item + .item {
        margin-left: -1px;
      }
      :host([variant='segmented']) .circle {
        display: none;
      }
      /* 실제 라디오는 조각 전체를 덮는다 */
      :host([variant='segmented']) input {
        top: 0;
        width: 100%;
        height: 100%;
      }
      :host([variant='segmented']) .text {
        position: relative;
        display: inline-flex;
        align-items: center;
        height: var(--onn-control-height-sm);
        padding: 0 var(--onn-space-2);
        border: 1px solid var(--onn-color-border-control);
        background: var(--onn-color-surface);
        white-space: nowrap;
        transition:
          background-color var(--onn-duration),
          border-color var(--onn-duration);
      }
      :host([variant='segmented']) .item:first-child .text {
        border-top-left-radius: var(--onn-radius);
        border-bottom-left-radius: var(--onn-radius);
      }
      :host([variant='segmented']) .item:last-child .text {
        border-top-right-radius: var(--onn-radius);
        border-bottom-right-radius: var(--onn-radius);
      }
      :host([variant='segmented']) .group:not(.is-readonly) .item:hover input:not(:checked):not(:disabled) ~ .text {
        background: var(--onn-color-surface-hover);
      }
      /* 고른 조각의 테두리가 이웃 조각의 테두리 위에 온다 */
      :host([variant='segmented']) input:checked ~ .text {
        z-index: 1;
        border-color: var(--onn-color-primary);
        background: var(--onn-color-primary);
        color: var(--onn-color-primary-fg);
      }
      :host([variant='segmented']) input:focus-visible ~ .text {
        z-index: 2;
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }
      /* 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 */
      :host([variant='segmented']) .group.is-readonly input ~ .text {
        background: var(--onn-color-surface-header);
      }
      :host([variant='segmented']) .group.is-readonly input:checked ~ .text {
        border-color: var(--onn-color-fg);
        background: var(--onn-color-fg);
        color: var(--onn-color-surface);
      }
      :host([variant='segmented']) .group.is-invalid input:not(:checked) ~ .text {
        border-color: var(--onn-color-danger);
      }
      :host([variant='segmented']) .group .item input:disabled ~ .text {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      :host([variant='segmented']) .group .item input:disabled:checked ~ .text {
        background: var(--onn-color-disabled-border);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],ut);ve([l()],oe.prototype,"value",void 0);ve([l({reflect:!0})],oe.prototype,"name",void 0);ve([l({type:Boolean,reflect:!0})],oe.prototype,"disabled",void 0);ve([l({type:Boolean,reflect:!0})],oe.prototype,"readonly",void 0);ve([l({type:Boolean,reflect:!0})],oe.prototype,"required",void 0);ve([l({type:Boolean,reflect:!0})],oe.prototype,"invalid",void 0);ve([l()],oe.prototype,"label",void 0);ve([l()],oe.prototype,"description",void 0);ve([l({attribute:!1})],oe.prototype,"options",void 0);ve([l({reflect:!0})],oe.prototype,"orientation",void 0);ve([l({reflect:!0})],oe.prototype,"variant",void 0);ve([b()],oe.prototype,"childItems",void 0);ve([b()],oe.prototype,"formDisabled",void 0);oe=ve([y("onn-radio-group")],oe);var we=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ue;let de=(Ue=class extends v{constructor(){super(),this.checked=!1,this.value="on",this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.invalid=!1,this.label="",this.description="",this.hasText=!1,this.formDisabled=!1,this.handleSlotChange=e=>{const t=e.target.assignedNodes({flatten:!0});this.hasText=t.some(o=>o.nodeType===Node.ELEMENT_NODE||(o.textContent??"").trim()!=="")},this.handleClick=e=>{this.readonly&&e.preventDefault()},this.handleChange=()=>{if(this.blocked||this.readonly){this.inner.checked=this.checked;return}this.checked=this.inner.checked,this.dispatchEvent(new CustomEvent("onn-change",{detail:{checked:this.checked},bubbles:!0,composed:!0}))},this.internals=this.attachInternals()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.checked=this.hasAttribute("checked")}get blocked(){return this.disabled||this.formDisabled}updated(){this.internals.setFormValue(this.checked?this.value:null),this.required&&!this.checked?this.internals.setValidity({valueMissing:!0},"켜야 하는 항목입니다.",this.inner):this.internals.setValidity({})}render(){return c`
      <label
        class=${g({base:!0,"is-readonly":this.readonly,"is-blocked":this.blocked})}
      >
        <input
          type="checkbox"
          role="switch"
          class=${g({"is-readonly":this.readonly,"is-invalid":this.invalid})}
          .checked=${ye(this.checked)}
          ?disabled=${this.blocked}
          ?required=${this.required}
          aria-label=${!this.hasText&&this.label?this.label:d}
          aria-invalid=${this.invalid?"true":d}
          aria-readonly=${this.readonly?"true":d}
          aria-describedby=${this.description?"description":d}
          @click=${this.handleClick}
          @change=${this.handleChange}
        />
        <span part="control" class="track" aria-hidden="true">
          <span part="thumb" class="thumb"></span>
        </span>
        <span part="label" class="text" ?hidden=${!this.hasText}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </label>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},Ue.formAssociated=!0,Ue.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Ue.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .base {
        position: relative;
        /* 호스트가 내용보다 크면 그 상자를 다 채운다: 빈 자리를 눌러도 눌린다 */
        flex: 1 1 auto;
        align-self: stretch;
        /* 글자가 몇 줄이든 한 덩어리로 위아래 가운데에 둔다 (flex 는 한 줄 안에서만 맞춘다) */
        display: grid;
        grid-auto-flow: column;
        justify-content: start;
        align-content: center;
        align-items: start;
        gap: var(--onn-space-1);
        color: var(--onn-color-fg);
        cursor: pointer;
      }
      .base.is-readonly {
        cursor: default;
      }
      .base.is-blocked {
        cursor: not-allowed;
      }

      /* 실제 input 은 트랙 위에 투명하게 겹쳐 둔다 (포커스 · 화면낭독기의 위치) */
      input {
        position: absolute;
        /* 누르는 자리가 아니라 내용의 첫 칸을 기준으로 놓는다 */
        grid-area: 1 / 1;
        top: 0.125rem;
        left: 0;
        width: 1.5rem;
        height: 0.875rem;
        margin: 0;
        opacity: 0;
        cursor: inherit;
      }

      .track {
        display: inline-flex;
        flex: none;
        align-items: center;
        width: 1.5rem;
        height: 0.875rem;
        /* 글자 한 줄(18px)의 가운데에 오게 한다 */
        margin-top: 0.125rem;
        /* 손잡이는 테두리 안쪽에서 1px 떨어져 있다 */
        padding: 1px;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius-pill);
        background: var(--onn-color-border-control);
        color: var(--onn-color-surface);
        transition:
          background-color var(--onn-duration),
          border-color var(--onn-duration);
      }
      .thumb {
        width: 0.625rem;
        height: 0.625rem;
        border-radius: 50%;
        background: currentColor;
        transition: transform var(--onn-duration);
      }
      .text[hidden] {
        display: none;
      }

      input:checked ~ .track {
        border-color: var(--onn-color-primary);
        background: var(--onn-color-primary);
        color: var(--onn-color-primary-fg);
      }
      /* 트랙 안쪽 너비 20px 에서 손잡이 10px 을 뺀 만큼 */
      input:checked ~ .track .thumb {
        transform: translateX(0.625rem);
      }
      input:focus-visible ~ .track {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      input.is-readonly ~ .track {
        border-color: var(--onn-color-border-control);
        background: var(--onn-color-surface-header);
        color: var(--onn-color-fg);
      }
      input.is-invalid ~ .track {
        border-color: var(--onn-color-danger);
      }
      input:disabled ~ .track {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      input:disabled ~ .text {
        color: var(--onn-color-disabled-fg);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Ue);we([l({type:Boolean})],de.prototype,"checked",void 0);we([l()],de.prototype,"value",void 0);we([l({reflect:!0})],de.prototype,"name",void 0);we([l({type:Boolean,reflect:!0})],de.prototype,"disabled",void 0);we([l({type:Boolean,reflect:!0})],de.prototype,"readonly",void 0);we([l({type:Boolean,reflect:!0})],de.prototype,"required",void 0);we([l({type:Boolean,reflect:!0})],de.prototype,"invalid",void 0);we([l()],de.prototype,"label",void 0);we([l()],de.prototype,"description",void 0);we([b()],de.prototype,"hasText",void 0);we([b()],de.prototype,"formDisabled",void 0);we([O("input")],de.prototype,"inner",void 0);de=we([y("onn-switch")],de);var ae=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ke;let X=(Ke=class extends v{constructor(){super(),this.value="",this.name="",this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.rows=3,this.resize="vertical",this.invalid=!1,this.label="",this.description="",this.formDisabled=!1,this.committed="",this.fromUser=!1,this.handleInput=()=>{this.inner.value!==this.value&&(this.fromUser=!0,this.value=this.inner.value)},this.commit=()=>{this.value!==this.committed&&(this.committed=this.value,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0})))},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}focus(e){var t;(t=this.inner)==null||t.focus(e)}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=this.getAttribute("value")??""}get blocked(){return this.disabled||this.formDisabled}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}willUpdate(e){e.has("value")&&(this.fromUser||(this.committed=this.value),this.fromUser=!1)}updated(){this.internals.setFormValue(this.value),this.required&&this.value===""?this.internals.setValidity({valueMissing:!0},"필수 입력 항목입니다.",this.inner):this.internals.setValidity({})}render(){return c`
      <textarea
        part="base"
        class=${g({"is-invalid":this.invalid,"no-resize":this.resize==="none"})}
        .value=${ye(this.value)}
        rows=${this.rows}
        placeholder=${this.placeholder||d}
        maxlength=${le(this.maxlength)}
        ?disabled=${this.blocked}
        ?readonly=${this.readonly}
        ?required=${this.required}
        aria-label=${le(this.accessibleName)}
        aria-invalid=${this.invalid?"true":d}
        aria-describedby=${this.description?"description":d}
        @input=${this.handleInput}
        @change=${this.commit}
        @blur=${this.commit}
      ></textarea>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},Ke.formAssociated=!0,Ke.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Ke.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-textarea-width, 100%);
        vertical-align: top;
      }

      textarea {
        display: block;
        width: 100%;
        margin: 0;
        /* 위아래 2px: 한 줄이면 24px 가 되어 onn-input 과 글자 줄이 맞는다 */
        padding: 0.125rem var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        /* 줄 높이(18px)도 함께 물려받는다 */
        font: inherit;
        letter-spacing: inherit;
        resize: vertical;
        transition: border-color var(--onn-duration);
      }
      textarea.no-resize {
        resize: none;
      }
      textarea::placeholder {
        color: var(--onn-color-muted-fg);
        opacity: 1;
      }
      textarea:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      textarea:read-only {
        background: var(--onn-color-surface-header);
      }
      textarea.is-invalid {
        border-color: var(--onn-color-danger);
      }
      textarea:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
        resize: none;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Ke);ae([l()],X.prototype,"value",void 0);ae([l({reflect:!0})],X.prototype,"name",void 0);ae([l()],X.prototype,"placeholder",void 0);ae([l({type:Boolean,reflect:!0})],X.prototype,"disabled",void 0);ae([l({type:Boolean,reflect:!0})],X.prototype,"readonly",void 0);ae([l({type:Boolean,reflect:!0})],X.prototype,"required",void 0);ae([l({type:Number})],X.prototype,"maxlength",void 0);ae([l({type:Number})],X.prototype,"rows",void 0);ae([l({reflect:!0})],X.prototype,"resize",void 0);ae([l({type:Boolean,reflect:!0})],X.prototype,"invalid",void 0);ae([l()],X.prototype,"label",void 0);ae([l()],X.prototype,"description",void 0);ae([b()],X.prototype,"formDisabled",void 0);ae([O("textarea")],X.prototype,"inner",void 0);X=ae([y("onn-textarea")],X);const xo=n=>{const e=/^(-?\d+)(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(n);if(!e)return;const t=e[2]??"",o=BigInt(e[1]+t),r=t.length-Number(e[3]??0);return r>=0?{units:o,scale:r}:{units:o*10n**BigInt(-r),scale:0}},Ci=n=>xo(String(n)),Ve=(n,e)=>n.units*10n**BigInt(e-n.scale),_t=(n,e)=>{const t=Math.max(n.scale,e.scale),[o,r]=[Ve(n,t),Ve(e,t)];return o<r?-1:o>r?1:0},kr=(n,e)=>{if(n.scale<=e)return n;const t=10n**BigInt(n.scale-e),o=n.units<0n?-t/2n:t/2n;return{units:(n.units+o)/t,scale:e}},Cr=({units:n,scale:e})=>{const t=String(n<0n?-n:n).padStart(e+1,"0"),o=t.slice(0,t.length-e),r=t.slice(t.length-e).replace(/0+$/,"");return`${n<0n?"-":""}${o}${r&&`.${r}`}`},Or=(n,e,t)=>{const o=xo(n||"0");if(!o)return;const r=Ci(t.step),i=r&&r.units>0n?r:{units:1n,scale:0},s={units:0n,scale:0},a=Ci(t.min),h=Ci(t.max),u=t.negative||a&&_t(a,s)>0?a:s,p=Math.max(o.scale,i.scale,(u==null?void 0:u.scale)??0,(h==null?void 0:h.scale)??0),f=Ve(i,p),E=Ce=>Ce-(Ce%f+f)%f;let R=Ve(o,p)+BigInt(e);e>0&&u&&R<Ve(u,p)&&(R=Ve(u,p)),e<0&&h&&R>Ve(h,p)&&(R=Ve(h,p));const V=e>0?-E(-R):E(R),N=kr({units:V,scale:p},t.decimals>0?Math.ceil(t.decimals):0);if(_t(N,o)!==e||u&&_t(N,u)<0||h&&_t(N,h)>0)return;const De=Cr(N);return De.replace(/^-|\..*$/g,"").length>t.digits?void 0:De},Rr=(n,e,t)=>{const o=xo(n);if(!o)return;const r=Ci(e),i=Ci(t);if(r&&_t(o,r)<0)return"under";if(i&&_t(o,i)>0)return"over"},jo=(n,e,t=n.length,o=n.length)=>{let r="",i=-1,s=0,a=0,h=!1,u=!1;for(let p=0;p<n.length;p+=1){p===t&&(i=r.length),p===o&&(u=!1);const f=n.charAt(p);if(f>="0"&&f<="9"){if(u)continue;h?a<e.decimals&&(r+=f,a+=1):s<e.digits&&(r+=f,s+=1)}else f==="."?e.decimals>0&&!h?(r+=f,h=!0):u=!0:f==="-"&&e.negative&&r===""&&!u&&(r+=f)}return{text:r,caret:i<0?r.length:i}},yi=(n,e=n.length)=>{const t=n.startsWith("-")?"-":"",o=n.slice(t.length),r=o.indexOf("."),i=r<0?o:o.slice(0,r),s=r<0?"":o.slice(r),a=t+i.replace(/\B(?=(\d{3})+(?!\d))/g,",")+s;let h=0,u=0;for(;u<a.length&&h<e;)a.charAt(u)!==","&&(h+=1),u+=1;return{text:a,caret:u}},Bo=n=>{const e=n.startsWith("-"),t=e?n.slice(1):n,o=t.indexOf(".");let r=(o<0?t:t.slice(0,o)).replace(/^0+(?=\d)/,"");const i=o<0?"":t.slice(o+1);if(r===""&&i==="")return"";r===""&&(r="0");const s=i===""?r:`${r}.${i}`,a=/^0(\.0*)?$/.test(s);return e&&!a?`-${s}`:s};var L=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Er=/^(Arrow\w+|Home|End|PageUp|PageDown)$/,Dr=n=>C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path
  d=${n>0?"m18 15-6-6-6 6":"m6 9 6 6 6-6"} /></svg>`;var He;let P=(He=class extends v{constructor(){super(),this.value="",this.name="",this.digits=15,this.decimals=0,this.negative=!1,this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.invalid=!1,this.label="",this.description="",this.step=1,this.stepper=!1,this.text="",this.formDisabled=!1,this.committed="",this.fromUser=!1,this.stopDropping=()=>{this.droppingAt=void 0},this.handleBlur=()=>{this.stopDropping(),this.commit()},this.handleBeforeInput=e=>{var s;if(this.droppingAt===void 0)return;const{selectionStart:t,selectionEnd:o}=this.inner,r=t===this.droppingAt&&o===this.droppingAt,i=e.inputType==="insertText"&&!e.isComposing&&((s=e.data)==null?void 0:s.length)===1;!r||!i?this.stopDropping():/\d/.test(e.data)&&e.preventDefault()},this.handleInput=e=>{const{isComposing:t,inputType:o,data:r}=e;if(t)return;const i=this.inner.value.slice(0,(this.inner.selectionEnd??0)-1);let s=!1;o==="insertText"&&r==="."?s=!(this.decimals>0)||i.includes("."):o==="insertText"&&(r==null?void 0:r.length)===1&&!/[\d-]/.test(r)&&(s=this.droppingAt!==void 0),this.applyTyped(),s&&(this.droppingAt=this.inner.selectionEnd??void 0)},this.applyTyped=()=>{const e=this.inner.value,t=this.inner.selectionEnd??e.length,o=!(this.decimals>0)&&this.text.includes("."),r=jo(e,this.rules,t,o?e.length:t);this.stopDropping();const i=yi(r.text,r.caret);i.text!==e&&(this.inner.value=i.text),this.inner.setSelectionRange(i.caret,i.caret),this.text=r.text;const s=Bo(r.text);s!==this.value&&(this.fromUser=!0,this.value=s)},this.commit=()=>{this.text=this.value,this.value!==this.committed&&(this.committed=this.value,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0})))},this.handleKeydown=e=>{var t;if(Er.test(e.key)&&this.stopDropping(),!(e.isComposing||e.keyCode===229)){if(e.key==="Enter"){this.commit(),(t=this.form)==null||t.requestSubmit();return}e.key!=="ArrowUp"&&e.key!=="ArrowDown"||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||this.blocked||this.readonly||(e.preventDefault(),this.stepBy(e.key==="ArrowUp"?1:-1))}},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}focus(e){var t;(t=this.inner)==null||t.focus(e)}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=this.getAttribute("value")??"",this.text=this.value,this.droppingAt=void 0}get blocked(){return this.disabled||this.formDisabled}get rules(){return{digits:this.digits,decimals:this.decimals,negative:this.negative}}get keypad(){return this.negative?"text":this.decimals>0?"decimal":"numeric"}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}willUpdate(e){e.has("value")&&(this.fromUser||(this.value=Bo(jo(this.value,this.rules).text),this.text=this.value,this.committed=this.value,this.droppingAt=void 0),this.fromUser=!1)}updated(){this.syncForm()}syncForm(){this.internals.setFormValue(this.value);const e=Rr(this.value,this.min,this.max);if(this.required&&this.value==="")this.internals.setValidity({valueMissing:!0},"필수 입력 항목입니다.",this.inner);else if(e==="under"){const t=yi(String(this.min)).text;this.internals.setValidity({rangeUnderflow:!0},`${t} 이상의 값을 입력하세요.`,this.inner)}else if(e==="over"){const t=yi(String(this.max)).text;this.internals.setValidity({rangeOverflow:!0},`${t} 이하의 값을 입력하세요.`,this.inner)}else this.internals.setValidity({})}render(){return c`
      <div class="wrap">
        <input
          part="base"
          class=${g({"is-invalid":this.invalid})}
          type="text"
          inputmode=${this.keypad}
          .value=${ye(yi(this.text).text)}
          placeholder=${this.placeholder||d}
          autocomplete="off"
          ?disabled=${this.blocked}
          ?readonly=${this.readonly}
          ?required=${this.required}
          aria-label=${le(this.accessibleName)}
          aria-invalid=${this.invalid?"true":d}
          aria-describedby=${this.description?"description":d}
          @beforeinput=${this.handleBeforeInput}
          @input=${this.handleInput}
          @compositionend=${this.applyTyped}
          @change=${this.commit}
          @blur=${this.handleBlur}
          @pointerdown=${this.stopDropping}
          @keydown=${this.handleKeydown}
        />
        ${this.stepper?c`<span class="stepper" aria-hidden="true">${this.renderStep(1)}${this.renderStep(-1)}</span>`:d}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}renderStep(e){const t=this.nextValue(e)===void 0;return c`<span
      class=${g({step:!0,"is-off":t})}
      @pointerdown=${o=>this.handlePress(o,e)}
      >${Dr(e)}</span
    >`}nextValue(e){if(this.blocked||this.readonly)return;const{step:t,min:o,max:r}=this;return Or(this.value,e,{...this.rules,step:t,min:o,max:r})}stepBy(e){this.stopDropping();const t=this.nextValue(e);t!==void 0&&(this.inner.value=yi(t).text,this.inner.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.syncForm(),this.commit())}handlePress(e,t){e.preventDefault(),!(e.button!==0||this.blocked)&&(this.inner.focus(),this.stepBy(t))}},He.formAssociated=!0,He.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},He.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-number-input-width, 160px);
        vertical-align: middle;
      }

      .wrap {
        position: relative;
      }

      input {
        display: block;
        width: 100%;
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        font-variant-numeric: tabular-nums;
        letter-spacing: inherit;
        text-align: right;
        appearance: none;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) input {
        height: var(--onn-control-height-md);
      }
      /* 단추(16px)와 글자 사이도 다른 쪽 여백과 같게 */
      :host([stepper]) input {
        padding-right: calc(1rem + var(--onn-space-1-5));
      }
      input::placeholder {
        color: var(--onn-color-muted-fg);
        opacity: 1;
      }
      input:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      input:read-only {
        background: var(--onn-color-surface-header);
      }
      input.is-invalid {
        border-color: var(--onn-color-danger);
      }
      input:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }

      /* ---- 올리고 내리는 단추. 칸의 테두리 안쪽에 위아래로 반씩 ---- */
      .stepper {
        position: absolute;
        inset: 1px 1px 1px auto;
        display: grid;
        grid-template-rows: 1fr 1fr;
        width: 1rem;
        border-radius: 0 calc(var(--onn-radius) - 1px) calc(var(--onn-radius) - 1px) 0;
        overflow: hidden;
        user-select: none;
      }
      .step {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 0;
        color: var(--onn-color-muted-fg);
        cursor: pointer;
      }
      .step svg {
        width: 0.625rem;
        height: 0.625rem;
        max-height: 100%;
      }
      .step:hover {
        background: var(--onn-color-surface-hover);
        color: var(--onn-color-fg);
      }
      .step.is-off {
        background: transparent;
        color: var(--onn-color-disabled-fg);
        cursor: default;
      }
      input:disabled + .stepper .step {
        cursor: not-allowed;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],He);L([l()],P.prototype,"value",void 0);L([l({reflect:!0})],P.prototype,"name",void 0);L([l({type:Number})],P.prototype,"digits",void 0);L([l({type:Number})],P.prototype,"decimals",void 0);L([l({type:Boolean,reflect:!0})],P.prototype,"negative",void 0);L([l()],P.prototype,"placeholder",void 0);L([l({type:Boolean,reflect:!0})],P.prototype,"disabled",void 0);L([l({type:Boolean,reflect:!0})],P.prototype,"readonly",void 0);L([l({type:Boolean,reflect:!0})],P.prototype,"required",void 0);L([l({reflect:!0})],P.prototype,"size",void 0);L([l({type:Boolean,reflect:!0})],P.prototype,"invalid",void 0);L([l()],P.prototype,"label",void 0);L([l()],P.prototype,"description",void 0);L([l({type:Number})],P.prototype,"min",void 0);L([l({type:Number})],P.prototype,"max",void 0);L([l({type:Number})],P.prototype,"step",void 0);L([l({type:Boolean,reflect:!0})],P.prototype,"stepper",void 0);L([b()],P.prototype,"text",void 0);L([b()],P.prototype,"formDisabled",void 0);L([O("input")],P.prototype,"inner",void 0);P=L([y("onn-number-input")],P);const _r=(n,e)=>e===2?n%4===0&&(n%100!==0||n%400===0)?29:28:e===4||e===6||e===9||e===11?30:31,Le=n=>{const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(n);if(!e)return!1;const t=Number(e[1]),o=Number(e[2]),r=Number(e[3]);return t>=1&&o>=1&&o<=12&&r>=1&&r<=_r(t,o)};var be=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Ar="9999-12-31",jr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`;var We;let re=(We=class extends v{constructor(){super(),this.value="",this.name="",this.min="",this.max="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.invalid=!1,this.label="",this.description="",this.formDisabled=!1,this.committed="",this.fromUser=!1,this.handleInput=()=>{var t;this.syncValidity();const e=((t=this.inner)==null?void 0:t.value)??"";e!==this.value&&(this.fromUser=!0,this.value=e)},this.handleBlur=()=>{this.syncValidity(),this.commit()},this.handleKeydown=e=>{var t;e.key==="Enter"&&(this.syncValidity(),this.commit(),(t=this.form)==null||t.requestSubmit())},this.openCalendar=()=>{var e,t;(e=this.inner)==null||e.focus();try{(t=this.inner)==null||t.showPicker()}catch{}},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}get form(){return this.internals.form}focus(e){var t;(t=this.inner)==null||t.focus(e)}checkValidity(){return this.syncValidity(),this.internals.checkValidity()}reportValidity(){return this.syncValidity(),this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){var e;this.value=this.getAttribute("value")??"",(e=this.inner)!=null&&e.validity.badInput&&(this.inner.value=""),this.requestUpdate()}get blocked(){return this.disabled||this.formDisabled}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}willUpdate(e){e.has("value")&&(this.fromUser||(Le(this.value)||(this.value=""),this.committed=this.value),this.fromUser=!1)}updated(){this.internals.setFormValue(this.value),this.syncValidity()}syncValidity(){const{value:e,inner:t}=this;t&&(t.validity.badInput?this.internals.setValidity({badInput:!0},"날짜를 끝까지 입력하세요.",t):this.required&&e===""?this.internals.setValidity({valueMissing:!0},"필수 입력 항목입니다.",t):e!==""&&Le(this.min)&&e<this.min?this.internals.setValidity({rangeUnderflow:!0},`${this.min} 또는 그 뒤의 날짜를 입력하세요.`,t):e!==""&&Le(this.max)&&e>this.max?this.internals.setValidity({rangeOverflow:!0},`${this.max} 또는 그 앞의 날짜를 입력하세요.`,t):this.internals.setValidity({}))}render(){return c`
      <div class="wrap">
        <input
          part="base"
          class=${g({"is-invalid":this.invalid,"is-empty":this.value===""})}
          type="date"
          .value=${ye(this.value)}
          min=${Le(this.min)?this.min:d}
          max=${Le(this.max)?this.max:Ar}
          ?disabled=${this.blocked}
          ?readonly=${this.readonly}
          ?required=${this.required}
          aria-label=${le(this.accessibleName)}
          aria-invalid=${this.invalid?"true":d}
          aria-describedby=${this.description?"description":d}
          @input=${this.handleInput}
          @blur=${this.handleBlur}
          @keydown=${this.handleKeydown}
        />
        ${this.readonly?d:c`<button
              part="button"
              type="button"
              tabindex="-1"
              aria-label="달력 열기"
              ?disabled=${this.blocked}
              @click=${this.openCalendar}
            >
              ${jr}
            </button>`}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}commit(){this.value!==this.committed&&(this.committed=this.value,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0})))}},We.formAssociated=!0,We.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},We.styles=[w,m`
      :host {
        position: relative;
        display: inline-block;
        width: var(--onn-date-picker-width, 130px);
        vertical-align: middle;
      }

      /* 달력 버튼의 기준. 호스트가 칸보다 커져도 (안쪽 여백 · ::before) 버튼은 칸을 따라간다 */
      .wrap {
        position: relative;
      }

      input {
        display: block;
        width: 100%;
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0 1.5rem 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        font-variant-numeric: tabular-nums;
        letter-spacing: inherit;
        appearance: none;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) input {
        height: var(--onn-control-height-md);
      }
      /* 브라우저가 붙이는 달력 그림은 테마 색을 따르지 않는다. 숨기고 달력 버튼이 대신한다 */
      input::-webkit-calendar-picker-indicator {
        display: none;
      }
      input:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      button {
        position: absolute;
        top: 50%;
        right: 0.1875rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.125rem;
        height: 1.125rem;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--onn-radius-sm);
        background: transparent;
        color: var(--onn-color-muted-fg);
        cursor: pointer;
        transform: translateY(-50%);
      }
      button:hover {
        color: var(--onn-color-fg);
      }
      button svg {
        width: 0.875rem;
        height: 0.875rem;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 빈 값 → 읽기 전용 → 오류 → 비활성 ---- */
      input.is-empty {
        color: var(--onn-color-muted-fg);
      }
      input:read-only {
        background: var(--onn-color-surface-header);
      }
      input.is-invalid {
        border-color: var(--onn-color-danger);
      }
      input:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
      button:disabled {
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],We);be([l()],re.prototype,"value",void 0);be([l({reflect:!0})],re.prototype,"name",void 0);be([l()],re.prototype,"min",void 0);be([l()],re.prototype,"max",void 0);be([l({type:Boolean,reflect:!0})],re.prototype,"disabled",void 0);be([l({type:Boolean,reflect:!0})],re.prototype,"readonly",void 0);be([l({type:Boolean,reflect:!0})],re.prototype,"required",void 0);be([l({reflect:!0})],re.prototype,"size",void 0);be([l({type:Boolean,reflect:!0})],re.prototype,"invalid",void 0);be([l()],re.prototype,"label",void 0);be([l()],re.prototype,"description",void 0);be([b()],re.prototype,"formDisabled",void 0);be([O("input")],re.prototype,"inner",void 0);re=be([y("onn-date-picker")],re);var Xi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},ft;let Oi=(ft=class extends v{constructor(){super(...arguments),this.href="",this.target="",this.rel=""}render(){const e=this.rel||(this.target==="_blank"?"noopener noreferrer":"");return c`<a
      part="base"
      href=${this.href||d}
      target=${this.target||d}
      rel=${e||d}
      ><slot></slot
    ></a>`}},ft.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},ft.styles=[w,m`
      /* 문장 안에 들어가므로 글자 모양은 주변에서 물려받는다 */
      :host {
        display: inline;
        font: inherit;
        letter-spacing: inherit;
      }

      a:any-link {
        border-radius: var(--onn-radius-sm);
        color: var(--onn-color-primary);
        text-decoration: underline;
        text-underline-offset: 0.15em;
        transition: color var(--onn-duration);
      }
      a:any-link:hover {
        color: var(--onn-color-primary-hover);
      }
      a:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 1px;
      }
    `],ft);Xi([l()],Oi.prototype,"href",void 0);Xi([l()],Oi.prototype,"target",void 0);Xi([l()],Oi.prototype,"rel",void 0);Oi=Xi([y("onn-link")],Oi);var Zi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Bt;let Ri=(Bt=class extends v{constructor(){super(...arguments),this.label="불러오는 중",this.showLabel=!1,this.size="sm"}render(){return c`
      <span part="base" class="base" role="status">
        <span part="ring" class="ring" aria-hidden="true"></span>
        <span part="label" class=${g({label:!0,"is-hidden":!this.showLabel})}
          >${this.label}</span
        >
      </span>
    `}},Bt.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .base {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: var(--onn-space-1);
        color: var(--onn-color-muted-fg);
        white-space: nowrap;
      }

      .ring {
        width: 1rem;
        height: 1rem;
        border: 2px solid var(--onn-color-primary);
        border-top-color: transparent;
        border-radius: 50%;
        animation: onn-spinner-spin 0.8s linear infinite;
      }
      :host([size='md']) .ring {
        width: 1.5rem;
        height: 1.5rem;
        border-width: 3px;
      }
      @keyframes onn-spinner-spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* 화면에서만 숨긴다. 화면낭독기는 읽는다 */
      .label.is-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
    `],Bt);Zi([l()],Ri.prototype,"label",void 0);Zi([l({type:Boolean,reflect:!0,attribute:"show-label"})],Ri.prototype,"showLabel",void 0);Zi([l({reflect:!0})],Ri.prototype,"size",void 0);Ri=Zi([y("onn-spinner")],Ri);var $o=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Br=["info","success","warning","danger","neutral"],wi=n=>C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">${n}</svg>`,Sr={info:wi(C`<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`),success:wi(C`<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`),warning:wi(C`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`),danger:wi(C`<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>`),neutral:wi(C`<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`)};var St;let qi=(St=class extends v{constructor(){super(...arguments),this.tone="info",this.heading=""}render(){const e=Br.includes(this.tone)?this.tone:"info";return c`
      <div part="base" class="base is-${e}" role=${e==="danger"||e==="warning"?"alert":"status"}>
        <span part="icon" class="icon" aria-hidden="true">${Sr[e]}</span>
        <div class="content">
          ${this.heading?c`<div part="heading" class="heading">${this.heading}</div>`:d}
          <div part="body"><slot></slot></div>
        </div>
      </div>
    `}},St.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        align-items: flex-start;
        gap: var(--onn-space-2);
        padding: var(--onn-space-2) var(--onn-space-3);
        border: 1px solid var(--onn-color-border);
        border-left: 3px solid var(--onn-color-info);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
      }

      .icon {
        display: inline-flex;
        flex: none;
        width: 1rem;
        height: 1rem;
        /* 첫 줄의 가운데에 맞춘다 */
        margin-top: calc((var(--onn-line-height) * 1em - 1rem) / 2);
        color: var(--onn-color-info);
      }
      .icon svg {
        width: 100%;
        height: 100%;
      }

      .content {
        flex: 1 1 auto;
        overflow-wrap: anywhere;
      }
      .heading {
        font-weight: 600;
      }

      /* ---- 상태색: 왼쪽 띠와 그림 ---- */
      .is-success {
        border-left-color: var(--onn-color-success);
      }
      .is-success .icon {
        color: var(--onn-color-success);
      }
      .is-warning {
        border-left-color: var(--onn-color-warning);
      }
      .is-warning .icon {
        color: var(--onn-color-warning);
      }
      .is-danger {
        border-left-color: var(--onn-color-danger);
      }
      .is-danger .icon {
        color: var(--onn-color-danger);
      }
      .is-neutral {
        border-left-color: var(--onn-color-muted-fg);
      }
      .is-neutral .icon {
        color: var(--onn-color-muted-fg);
      }
    `],St);$o([l({reflect:!0})],qi.prototype,"tone",void 0);$o([l()],qi.prototype,"heading",void 0);qi=$o([y("onn-alert")],qi);var je=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Pr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;var Pt;let Ee=(Pt=class extends v{constructor(){super(...arguments),this.open=!1,this.heading="",this.size="sm",this.placement="center",this.alert=!1,this.hasFooter=!1,this.scrollable=!1,this.sizes=new ResizeObserver(()=>{this.scrollable=this.body.scrollHeight>this.body.clientHeight}),this.handleFooterChange=e=>{this.hasFooter=e.target.assignedElements().length>0},this.close=()=>{this.dialog.close()},this.handleClose=()=>{!this.open||this.dialog.open||(this.open=!1,this.dispatchEvent(new CustomEvent("onn-close",{bubbles:!0,composed:!0})))}}firstUpdated(){this.sizes.observe(this.body),this.sizes.observe(this.body.firstElementChild)}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}updated(e){e.has("open")&&this.sync()}sync(){const e=this.dialog;this.open&&!e.open?(e.showModal(),this.focusWanted()):!this.open&&e.open&&e.close()}async focusWanted(){const e=this.querySelector("[autofocus]");await(e==null?void 0:e.updateComplete),e==null||e.focus()}render(){return c`
      <dialog
        part="base"
        role=${this.alert?"alertdialog":d}
        aria-labelledby="heading"
        aria-describedby=${this.alert?"body":d}
        @close=${this.handleClose}
      >
        <header part="header">
          <h2 part="heading" id="heading">${this.heading}</h2>
          <button part="close" class="close" type="button" aria-label="닫기" @click=${this.close}>
            ${Pr}
          </button>
        </header>
        <div part="body" id="body" class="body" tabindex=${this.scrollable?"0":d}>
          <div><slot></slot></div>
        </div>
        <footer part="footer" class=${g({"is-empty":!this.hasFooter})}>
          <slot name="footer" @slotchange=${this.handleFooterChange}></slot>
        </footer>
      </dialog>
    `}},Pt.styles=[w,m`
      /* 호스트는 자리를 차지하지 않는다. 창은 맨 위 층에 뜬다 */
      :host {
        display: contents;
      }

      dialog {
        width: 400px;
        max-width: calc(100vw - 2 * var(--onn-space-4));
        max-height: calc(100vh - 2 * var(--onn-space-4));
        padding: 0;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        box-shadow: var(--onn-shadow-overlay);
        color: var(--onn-color-fg);
      }
      /* 닫힌 dialog 는 브라우저가 숨긴다. 열렸을 때만 세로로 쌓는다 */
      dialog[open] {
        display: flex;
        flex-direction: column;
      }
      :host([size='md']) dialog {
        width: 600px;
      }
      :host([size='lg']) dialog {
        width: 800px;
      }
      /* 옆 패널: 오른쪽 끝에 붙고 높이가 화면 전체다 */
      :host([placement='right']) dialog {
        height: 100%;
        max-width: calc(100vw - var(--onn-space-4));
        max-height: none;
        margin: 0 0 0 auto;
        border-width: 0 0 0 1px;
        border-radius: 0;
      }
      dialog::backdrop {
        background: var(--onn-dialog-backdrop, var(--onn-color-backdrop));
      }

      header {
        display: flex;
        flex: none;
        align-items: center;
        gap: var(--onn-space-2);
        padding: var(--onn-space-2) var(--onn-space-2) var(--onn-space-2) var(--onn-space-3);
        border-bottom: 1px solid var(--onn-color-border);
      }
      h2 {
        flex: 1 1 auto;
        min-width: 0;
        margin: 0;
        font-size: var(--onn-font-size);
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      .close {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: var(--onn-control-height-sm);
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--onn-radius-sm);
        background: transparent;
        color: var(--onn-color-muted-fg);
        cursor: pointer;
      }
      .close:hover {
        background: var(--onn-color-surface-hover);
        color: var(--onn-color-fg);
      }
      .close:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }
      .close svg {
        width: 1rem;
        height: 1rem;
      }

      .body {
        flex: 1 1 auto;
        padding: var(--onn-space-3);
        overflow: auto;
      }
      .body:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }

      footer {
        display: flex;
        flex: none;
        justify-content: flex-end;
        gap: var(--onn-space-2);
        padding: var(--onn-space-2) var(--onn-space-3);
        border-top: 1px solid var(--onn-color-border);
      }
      footer.is-empty {
        display: none;
      }
    `],Pt);je([l({type:Boolean,reflect:!0})],Ee.prototype,"open",void 0);je([l()],Ee.prototype,"heading",void 0);je([l({reflect:!0})],Ee.prototype,"size",void 0);je([l({reflect:!0})],Ee.prototype,"placement",void 0);je([l({type:Boolean,reflect:!0})],Ee.prototype,"alert",void 0);je([b()],Ee.prototype,"hasFooter",void 0);je([b()],Ee.prototype,"scrollable",void 0);je([O("dialog")],Ee.prototype,"dialog",void 0);je([O(".body")],Ee.prototype,"body",void 0);Ee=je([y("onn-dialog")],Ee);var kt=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},zt;let ot=(zt=class extends v{constructor(){super(...arguments),this.open=!1,this.kind="alert",this.heading="알림",this.confirmLabel="확인",this.cancelLabel="취소",this.handleDialogClose=e=>{e.stopPropagation(),this.finish(!1)}}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}updated(e){e.has("open")&&this.open&&this.focusFirst()}async focusFirst(){await this.dialog.updateComplete;const e=this.kind==="confirm"?"cancel":"confirm",t=this.renderRoot.querySelector(`[part="${e}"]`);await(t==null?void 0:t.updateComplete),t==null||t.focus()}render(){return c`
      <onn-dialog
        part="dialog"
        alert
        heading=${this.heading}
        .open=${this.open}
        @onn-close=${this.handleDialogClose}
      >
        <slot></slot>
        ${this.kind==="confirm"?c`<onn-button
              part="cancel"
              slot="footer"
              variant="line-basic"
              @click=${()=>this.finish(!1)}
              >${this.cancelLabel}</onn-button
            >`:d}
        <onn-button part="confirm" slot="footer" @click=${()=>this.finish(!0)}
          >${this.confirmLabel}</onn-button
        >
      </onn-dialog>
    `}finish(e){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("onn-close",{detail:{confirmed:e},bubbles:!0,composed:!0})))}},zt.styles=[w,m`
      /* 호스트는 자리를 차지하지 않는다 */
      :host {
        display: contents;
      }
    `],zt);kt([l({type:Boolean,reflect:!0})],ot.prototype,"open",void 0);kt([l({reflect:!0})],ot.prototype,"kind",void 0);kt([l()],ot.prototype,"heading",void 0);kt([l({attribute:"confirm-label"})],ot.prototype,"confirmLabel",void 0);kt([l({attribute:"cancel-label"})],ot.prototype,"cancelLabel",void 0);kt([O("onn-dialog")],ot.prototype,"dialog",void 0);ot=kt([y("onn-message-dialog")],ot);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const So=(n,e,t)=>{const o=new Map;for(let r=e;r<=t;r++)o.set(n[r],r);return o},Xo=Yi(class extends Gi{constructor(n){if(super(n),n.type!==Be.CHILD)throw Error("repeat() can only be used in text expressions")}dt(n,e,t){let o;t===void 0?t=e:e!==void 0&&(o=e);const r=[],i=[];let s=0;for(const a of n)r[s]=o?o(a,s):s,i[s]=t(a,s),s++;return{values:i,keys:r}}render(n,e,t){return this.dt(n,e,t).values}update(n,[e,t,o]){const r=gr(n),{values:i,keys:s}=this.dt(e,t,o);if(!Array.isArray(r))return this.ut=s,i;const a=this.ut??(this.ut=[]),h=[];let u,p,f=0,E=r.length-1,R=0,V=i.length-1;for(;f<=E&&R<=V;)if(r[f]===null)f++;else if(r[E]===null)E--;else if(a[f]===s[R])h[R]=ct(r[f],i[R]),f++,R++;else if(a[E]===s[V])h[V]=ct(r[E],i[V]),E--,V--;else if(a[f]===s[V])h[V]=ct(r[f],i[V]),mi(n,h[V+1],r[f]),f++,V--;else if(a[E]===s[R])h[R]=ct(r[E],i[R]),mi(n,r[f],r[E]),E--,R++;else if(u===void 0&&(u=So(s,R,V),p=So(a,f,E)),u.has(a[f]))if(u.has(a[E])){const N=p.get(s[R]),De=N!==void 0?r[N]:null;if(De===null){const Ce=mi(n,r[f]);ct(Ce,i[R]),h[R]=Ce}else h[R]=ct(De,i[R]),mi(n,r[f],De),r[N]=null;R++}else so(r[E]),E--;else so(r[f]),f++;for(;R<=V;){const N=mi(n,h[V+1]);ct(N,i[R]),h[R++]=N}for(;f<=E;){const N=r[f++];N!==null&&so(N)}return this.ut=s,Yo(n,h),pt}});var Ji=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const zr=5,Mr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;var Mt;let Ei=(Mt=class extends v{constructor(){super(...arguments),this.duration=4e3,this.items=[],this.timers=new Map,this.lastId=0,this.paused=!1,this.syncPause=()=>{const e=this.base.matches(":hover, :focus-within");if(e!==this.paused){this.paused=e;for(const t of this.items)e?this.stop(t.id):this.start(t)}}}show(e,t={}){if(!e)return;const o={id:this.lastId+=1,text:e,tone:t.tone??"info",duration:t.duration??this.duration},r=[...this.items,o];for(const i of r.splice(0,Math.max(0,r.length-zr)))this.stop(i.id);this.items=r,this.paused||this.start(o)}disconnectedCallback(){super.disconnectedCallback();for(const e of[...this.timers.keys()])this.stop(e);this.items=[]}updated(e){if(!e.has("items")||!this.isConnected)return;const t=this.base.matches(":popover-open");this.items.length>0&&!t?this.base.showPopover():this.items.length===0&&t&&this.base.hidePopover(),this.syncPause()}start(e){this.stop(e.id),e.duration>0&&this.timers.set(e.id,setTimeout(()=>this.dismiss(e.id),e.duration))}stop(e){clearTimeout(this.timers.get(e)),this.timers.delete(e)}dismiss(e){this.stop(e),this.items=this.items.filter(t=>t.id!==e)}render(){return c`
      <div
        part="base"
        class="base"
        popover="manual"
        @mouseenter=${this.syncPause}
        @mouseleave=${this.syncPause}
        @focusin=${this.syncPause}
        @focusout=${this.syncPause}
      >
        ${Xo(this.items,e=>e.id,e=>c`
            <div part="item" class="item">
              <onn-alert tone=${e.tone}><span class="text">${e.text}</span></onn-alert>
              <button
                part="close"
                class="close"
                type="button"
                aria-label="닫기"
                @click=${()=>this.dismiss(e.id)}
              >
                ${Mr}
              </button>
            </div>
          `)}
      </div>
    `}},Mt.styles=[w,m`
      /* 호스트는 자리를 차지하지 않는다. 알림 영역은 맨 위 층에 뜬다 */
      :host {
        display: contents;
      }

      .base {
        position: fixed;
        inset: auto var(--onn-space-4) var(--onn-space-4) auto;
        flex-direction: column;
        gap: var(--onn-space-2);
        width: var(--onn-toast-width, 320px);
        max-width: calc(100vw - 2 * var(--onn-space-4));
        padding: 0;
        border: 0;
        background: transparent;
        overflow: visible;
      }
      /* 닫힌 영역은 브라우저가 감춘다 (display: none). 열렸을 때만 모양을 준다 */
      .base:popover-open {
        display: flex;
      }

      .item {
        position: relative;
        border-radius: var(--onn-radius);
        box-shadow: var(--onn-shadow-overlay);
      }
      /* 닫기 버튼의 자리를 비운다 */
      .text {
        display: block;
        padding-right: var(--onn-space-6);
      }

      .close {
        position: absolute;
        top: var(--onn-space-1);
        right: var(--onn-space-1);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--onn-control-height-sm);
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--onn-radius-sm);
        background: transparent;
        color: var(--onn-color-muted-fg);
        cursor: pointer;
      }
      .close:hover {
        background: var(--onn-color-surface-hover);
        color: var(--onn-color-fg);
      }
      .close:focus-visible {
        outline: 2px solid var(--onn-color-ring);
      }
      .close svg {
        width: 1rem;
        height: 1rem;
      }
    `],Mt);Ji([l({type:Number})],Ei.prototype,"duration",void 0);Ji([b()],Ei.prototype,"items",void 0);Ji([O(".base")],Ei.prototype,"base",void 0);Ei=Ji([y("onn-toast")],Ei);var Bi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Vt;let di=(Vt=class extends v{constructor(){super(...arguments),this.value="",this.label="",this.disabled=!1,this.active=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tabpanel")}updated(e){e.has("label")&&(this.label?this.setAttribute("aria-label",this.label):this.removeAttribute("aria-label"))}render(){return c`<slot></slot>`}},Vt.styles=[w,m`
      :host {
        display: block;
      }
      /* 고르지 않은 내용은 자리를 차지하지 않는다 */
      :host(:not([active])) {
        display: none;
      }
    `],Vt);Bi([l({reflect:!0})],di.prototype,"value",void 0);Bi([l({reflect:!0})],di.prototype,"label",void 0);Bi([l({type:Boolean,reflect:!0})],di.prototype,"disabled",void 0);Bi([l({type:Boolean})],di.prototype,"active",void 0);di=Bi([y("onn-tab-panel")],di);var ko=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Lt;let Ti=(Lt=class extends v{constructor(){super(...arguments),this.value="",this.label="",this.tabs=[],this.handleKeydown=e=>{const t=this.enabledTabs,o=t.findIndex(i=>i.value===this.current);let r;if(e.key==="ArrowRight")r=t[(o+1)%t.length];else if(e.key==="ArrowLeft")r=t[(o-1+t.length)%t.length];else if(e.key==="Home")r=t[0];else if(e.key==="End")r=t[t.length-1];else return;e.preventDefault(),r&&(this.select(r),this.updateComplete.then(()=>{var i;return(i=this.renderRoot.querySelector('[aria-selected="true"]'))==null?void 0:i.focus()}))}}connectedCallback(){super.connectedCallback(),this.observer=new MutationObserver(()=>this.requestUpdate()),this.observer.observe(this,{childList:!0,subtree:!0,attributeFilter:["value","label","disabled"]})}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect()}get panels(){return[...this.children].filter(e=>e.localName==="onn-tab-panel")}get enabledTabs(){return this.tabs.filter(e=>!e.disabled)}willUpdate(){var t;this.tabs=this.panels.map(({value:o,label:r,disabled:i})=>({value:o,label:r,disabled:i}));const e=this.enabledTabs;this.current=(t=e.find(o=>o.value===this.value)??e[0])==null?void 0:t.value}updated(){for(const e of this.panels)e.toggleAttribute("active",!e.disabled&&e.value===this.current)}render(){return c`
      <div class="bar">
        <div
          part="list"
          class="list"
          role="tablist"
          aria-label=${this.label||d}
          @keydown=${this.handleKeydown}
        >
          ${this.tabs.map(e=>{const t=!e.disabled&&e.value===this.current;return c`<button
              part="tab"
              class="tab"
              type="button"
              role="tab"
              aria-selected=${t?"true":"false"}
              tabindex=${t?"0":"-1"}
              ?disabled=${e.disabled}
              @click=${()=>this.select(e)}
            >
              <span class="text">${e.label}</span>
              <span class="sizer" aria-hidden="true">${e.label}</span>
            </button>`})}
        </div>
      </div>
      <slot></slot>
    `}select({value:e,disabled:t}){t||e===this.current||(this.value=e,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:e},bubbles:!0,composed:!0})))}},Lt.styles=[w,m`
      :host {
        display: block;
      }

      .bar {
        margin-bottom: var(--onn-space-3);
        border-bottom: 1px solid var(--onn-color-border);
      }
      /* 탭이 많으면 줄을 바꾸지 않고 가로로 스크롤한다. 고른 탭의 선이 아래 선을 덮도록 1px 내려온다 */
      .list {
        display: flex;
        margin-bottom: -1px;
        overflow-x: auto;
      }

      .tab {
        display: inline-flex;
        flex: none;
        flex-direction: column;
        justify-content: center;
        height: var(--onn-control-height-md);
        margin: 0;
        padding: 0 var(--onn-space-3);
        border: 0;
        border-bottom: 2px solid transparent;
        background: transparent;
        color: var(--onn-color-muted-fg);
        font: inherit;
        cursor: pointer;
      }
      /* 굵은 글자의 너비를 미리 잡아 둔다: 고른 탭이 바뀌어도 탭의 너비가 변하지 않는다 */
      .sizer {
        height: 0;
        overflow: hidden;
        /* 높이가 0 이라 보이지는 않는다. 페이지에서 찾기에 두 번 걸리지 않게 한다 */
        visibility: hidden;
        font-weight: 700;
      }
      .tab:hover {
        color: var(--onn-color-fg);
      }
      .tab[aria-selected='true'] {
        border-bottom-color: var(--onn-color-primary);
        color: var(--onn-color-primary);
        font-weight: 700;
      }
      .tab:disabled {
        color: var(--onn-color-disabled-fg);
        cursor: default;
      }
      .tab:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }
    `],Lt);ko([l()],Ti.prototype,"value",void 0);ko([l()],Ti.prototype,"label",void 0);Ti=ko([y("onn-tabs")],Ti);var Si=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Vi=n=>C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">${n}</svg>`,Vr={first:Vi(C`<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>`),prev:Vi(C`<path d="m15 18-6-6 6-6"/>`),next:Vi(C`<path d="m9 18 6-6-6-6"/>`),last:Vi(C`<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>`)},Po=5;var Nt;let ci=(Nt=class extends v{constructor(){super(...arguments),this.page=1,this.total=0,this.pageSize=20,this.label="페이지 이동"}get count(){const e=Math.ceil(this.total/this.pageSize);return this.total>0&&this.pageSize>0&&Number.isFinite(e)?e:1}get current(){const e=Math.floor(this.page);return e>=1?Math.min(e,this.count):1}get numbers(){const{count:e,current:t}=this,o=Math.min(Po,e),r=Math.max(1,Math.min(t-Math.floor(Po/2),e-o+1));return Array.from({length:o},(i,s)=>r+s)}render(){const{count:e,current:t}=this,o=t===1,r=t===e;return c`
      <nav part="base" class="base" aria-label=${this.label||d}>
        ${this.move("first","처음 페이지",1,o)}
        ${this.move("prev","이전 페이지",t-1,o)}
        ${Xo(this.numbers,i=>i,i=>c`<button
              part="button"
              class="button"
              type="button"
              aria-label="${i} 페이지"
              aria-current=${i===t?"page":d}
              @click=${()=>this.go(i)}
            >
              ${i}
            </button>`)}
        ${this.move("next","다음 페이지",t+1,r)}
        ${this.move("last","마지막 페이지",e,r)}
      </nav>
    `}move(e,t,o,r){return c`<button
      part="button"
      class="button"
      type="button"
      aria-label=${t}
      aria-disabled=${r?"true":d}
      @click=${()=>this.go(o)}
    >
      ${Vr[e]}
    </button>`}go(e){e===this.current||e<1||e>this.count||(this.page=e,this.dispatchEvent(new CustomEvent("onn-change",{detail:{page:e},bubbles:!0,composed:!0})))}},Nt.styles=[w,m`
      :host {
        display: inline-block;
      }

      .base {
        display: flex;
        align-items: center;
        gap: var(--onn-space-1);
      }

      .button {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        min-width: var(--onn-control-height-sm);
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0 var(--onn-space-1);
        border: 0;
        border-radius: var(--onn-radius-sm);
        background: transparent;
        color: var(--onn-color-fg);
        font: inherit;
        cursor: pointer;
      }
      .button:hover {
        background: var(--onn-color-surface-hover);
      }
      .button[aria-current='page'] {
        background: var(--onn-color-primary);
        color: var(--onn-color-primary-fg);
        cursor: default;
      }
      .button[aria-disabled='true'] {
        background: transparent;
        color: var(--onn-color-disabled-fg);
        cursor: default;
      }
      .button:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }
      .button svg {
        width: 1rem;
        height: 1rem;
      }
    `],Nt);Si([l({type:Number})],ci.prototype,"page",void 0);Si([l({type:Number})],ci.prototype,"total",void 0);Si([l({type:Number,attribute:"page-size"})],ci.prototype,"pageSize",void 0);Si([l()],ci.prototype,"label",void 0);ci=Si([y("onn-pagination")],ci);var Ct=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Lr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;var It;let rt=(It=class extends v{constructor(){super(...arguments),this.heading="",this.collapsible=!1,this.collapsed=!1,this.hasActions=!1,this.scrollable=!1,this.sizes=new ResizeObserver(()=>{const e=this.body;this.scrollable=e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}),this.handleContentChange=e=>{for(const t of e.target.assignedElements())this.sizes.observe(t)},this.handleActionsChange=e=>{this.hasActions=e.target.assignedElements().length>0},this.toggle=()=>{this.collapsed=!this.collapsed,this.dispatchEvent(new CustomEvent("onn-toggle",{detail:{collapsed:this.collapsed},bubbles:!0,composed:!0}))}}firstUpdated(){this.sizes.observe(this.body)}render(){const e=this.heading!==""||this.collapsible||this.hasActions;return c`
      <div
        part="base"
        class=${g({base:!0,"is-collapsed":this.collapsed})}
        role="group"
        aria-labelledby=${this.heading?"heading":d}
      >
        <div part="header" class=${g({header:!0,"is-empty":!e})}>
          ${this.collapsible?c`<button
                part="heading"
                class="heading"
                type="button"
                aria-expanded=${this.collapsed?"false":"true"}
                aria-controls="body"
                @click=${this.toggle}
              >
                <span class="chevron">${Lr}</span>
                <span class="label" id="heading">${this.heading}</span>
              </button>`:c`<div part="heading" class="heading" id="heading">${this.heading}</div>`}
          <slot name="actions" @slotchange=${this.handleActionsChange}></slot>
        </div>
        <div part="body" class="body" id="body" tabindex=${this.scrollable?"0":d}>
          <slot @slotchange=${this.handleContentChange}></slot>
        </div>
      </div>
    `}},It.styles=[w,m`
      /* 높이가 정해진 자리에서는 상자가 그 높이까지 늘어난다 */
      :host {
        display: flex;
      }

      .base {
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        border: 1px solid var(--onn-color-border);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        /* 제목 줄의 바탕이 둥근 모서리 밖으로 나가지 않게 한다 */
        overflow: hidden;
      }
      /* 접히면 제목 줄만큼만 그린다 */
      .base.is-collapsed {
        align-self: flex-start;
      }

      .header {
        display: flex;
        flex: none;
        align-items: center;
        gap: var(--onn-space-2);
        min-height: var(--onn-control-height-md);
        padding: 0 var(--onn-space-3);
        border-bottom: 1px solid var(--onn-color-border);
        background: var(--onn-color-surface-header);
        /* 긴 제목이 상자의 너비를 늘리지 않게 한다 (grid · flex 안에서도) */
        contain: inline-size;
      }
      .header.is-empty {
        display: none;
      }
      .is-collapsed .header {
        border-bottom: 0;
      }

      .heading {
        flex: 1 1 auto;
        font-size: var(--onn-font-size-title);
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      /* 접을 수 있을 때: 제목이 버튼이다 */
      button.heading {
        display: flex;
        align-items: center;
        gap: var(--onn-space-1);
        align-self: stretch;
        margin: 0;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: var(--onn-font-size-title);
        font-weight: 700;
        text-align: left;
        cursor: pointer;
      }
      button.heading:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chevron {
        flex: none;
        width: 1rem;
        height: 1rem;
        color: var(--onn-color-muted-fg);
      }
      .is-collapsed .chevron {
        transform: rotate(-90deg);
      }

      .body {
        flex: 1 1 auto;
        padding: var(--onn-panel-padding, var(--onn-space-3));
        overflow: auto;
      }
      .body:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }
      .is-collapsed .body {
        display: none;
      }
    `],It);Ct([l()],rt.prototype,"heading",void 0);Ct([l({type:Boolean,reflect:!0})],rt.prototype,"collapsible",void 0);Ct([l({type:Boolean,reflect:!0})],rt.prototype,"collapsed",void 0);Ct([b()],rt.prototype,"hasActions",void 0);Ct([b()],rt.prototype,"scrollable",void 0);Ct([O(".body")],rt.prototype,"body",void 0);rt=Ct([y("onn-panel")],rt);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Zo="important",Nr=" !"+Zo,At=Yi(class extends Gi{constructor(n){var e;if(super(n),n.type!==Be.ATTRIBUTE||n.name!=="style"||((e=n.strings)==null?void 0:e.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((e,t)=>{const o=n[t];return o==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(n,[e]){const{style:t}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const o of this.ft)e[o]==null&&(this.ft.delete(o),o.includes("-")?t.removeProperty(o):t[o]=null);for(const o in e){const r=e[o];if(r!=null){this.ft.add(o);const i=typeof r=="string"&&r.endsWith(Nr);o.includes("-")||i?t.setProperty(o,i?r.slice(0,-11):r,i?Zo:""):t[o]=r}}return pt}});var Jo=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const ho=["top","left","fill","right","bottom"],Ir=n=>{const e=n.getAttribute("dock");return ho.includes(e)?e:"top"},qr=n=>{var t;const e=((t=n.getAttribute("dock-size"))==null?void 0:t.trim())??"";return/^\d+(\.\d+)?$/.test(e)?`${e}px`:e};var vt;let po=(vt=class extends v{constructor(){super(...arguments),this.cells=[],this.childObserver=new MutationObserver(()=>this.read()),this.attributeObserver=new MutationObserver(()=>this.read())}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0}),this.read()}read(){for(const t of this.children)this.attributeObserver.observe(t,{attributes:!0,attributeFilter:["dock","dock-size","hidden"]});const e=[...this.children].filter(t=>!t.hasAttribute("hidden")).map(t=>({el:t,side:Ir(t),size:qr(t)}));this.cells=ho.flatMap(t=>e.filter(o=>o.side===t))}updated(){this.renderRoot.querySelectorAll("slot").forEach((e,t)=>{e.assign(this.cells[t].el)})}render(){const e=h=>this.cells.filter(u=>u.side===h),[t,o,r,i,s]=ho.map(e),a=o.length+r.length+i.length>0;return c`
      ${t.map(h=>this.cell(h))}
      ${a?c`<div class="middle">
            ${o.map(h=>this.cell(h))}${r.map(h=>this.cell(h))}
            ${i.map(h=>this.cell(h))}
          </div>`:d}
      ${s.map(h=>this.cell(h))}
    `}cell({side:e,size:t}){return c`<div class="cell ${e}" style=${At(e==="top"||e==="bottom"?{height:t}:{width:t})}>
      <slot></slot>
    </div>`}},vt.shadowRootOptions={...v.shadowRootOptions,slotAssignment:"manual"},vt.styles=[w,m`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--onn-dock-gap, var(--onn-space-2));
        height: 100%;
      }

      .middle {
        display: flex;
        flex: 1 1 auto;
        gap: var(--onn-dock-gap, var(--onn-space-2));
        min-height: 0;
      }

      /* 자리 하나. 넣은 것이 자리의 너비와 높이에 맞게 늘어나고, 내용이 커도 자리를 넓히지 않는다 */
      .cell {
        display: grid;
        grid-template: minmax(0, 1fr) / minmax(0, 1fr);
        flex: none;
      }
      .cell.fill {
        flex: 1 1 0;
      }
      /* 가운데 줄이 없을 때 첫 아래 것을, 나머지 칸이 없을 때 첫 오른쪽 것을 끝으로 민다 */
      .bottom:first-child,
      :not(.bottom) + .bottom {
        margin-top: auto;
      }
      .right:first-child,
      :not(.right) + .right {
        margin-left: auto;
      }
    `],vt);Jo([b()],po.prototype,"cells",void 0);po=Jo([y("onn-dock")],po);var fi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const zo=3;var qt;let gt=(qt=class extends v{constructor(){super(...arguments),this.columns=zo,this.label="조회 조건",this.searchLabel="조회",this.resetLabel="초기화",this.hideReset=!1}get columnCount(){const e=Math.floor(this.columns);return e>=1?e:zo}render(){const e=`repeat(${this.columnCount}, minmax(0, 1fr))`;return c`
      <div part="base" class="base" role="search" aria-label=${this.label}>
        <div part="fields" class="fields" style=${At({gridTemplateColumns:e})}>
          <slot></slot>
        </div>
        <div part="actions" class="actions">
          <slot name="actions"></slot>
          ${this.hideReset?d:c`<onn-button part="reset" variant="line-basic" size="md" @click=${this.reset}
                >${this.resetLabel}</onn-button
              >`}
          <onn-button part="search" variant="solid-primary" size="md" @click=${this.search}
            >${this.searchLabel}</onn-button
          >
        </div>
      </div>
    `}notify(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}search(){var e;this.notify("onn-search"),(e=this.closest("form"))==null||e.requestSubmit()}reset(){var e;(e=this.closest("form"))==null||e.reset(),this.notify("onn-reset")}},qt.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        align-items: center;
        gap: var(--onn-space-4);
        padding: var(--onn-space-2) var(--onn-space-3);
        border: 1px solid var(--onn-color-border);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
      }

      .fields {
        display: grid;
        flex: 1 1 auto;
        align-items: center;
        gap: var(--onn-space-1-5);
      }

      .actions {
        display: flex;
        flex: none;
        align-items: center;
        gap: var(--onn-space-2);
      }
    `],qt);fi([l({type:Number})],gt.prototype,"columns",void 0);fi([l()],gt.prototype,"label",void 0);fi([l({attribute:"search-label"})],gt.prototype,"searchLabel",void 0);fi([l({attribute:"reset-label"})],gt.prototype,"resetLabel",void 0);fi([l({type:Boolean,reflect:!0,attribute:"hide-reset"})],gt.prototype,"hideReset",void 0);gt=fi([y("onn-search-panel")],gt);var Co=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Tr=["neutral","primary","success","warning","danger","info"];var Tt;let Fi=(Tt=class extends v{constructor(){super(...arguments),this.tone="neutral",this.variant="soft"}render(){const e=Tr.includes(this.tone)?this.tone:"neutral",t={base:!0,[`is-${e}`]:!0,"is-toned":e!=="neutral","is-solid":this.variant==="solid"};return c`<span part="base" class=${g(t)}><slot></slot></span>`}},Tt.styles=[w,m`
      :host {
        display: inline-flex;
        /* 글 줄 안에서는 안의 글자와 줄의 글자가 같은 기준선에 놓인다 (middle 은 2px 쯤 아래로 처진다) */
        vertical-align: baseline;
      }

      .base {
        --_fg: var(--onn-color-muted-fg);
        --_bg: var(--onn-color-surface-hover);
        --_border: var(--onn-color-border);
        display: inline-flex;
        align-items: center;
        height: 1.125rem;
        padding: 0 var(--onn-space-1-5);
        border: 1px solid var(--_border);
        border-radius: var(--onn-radius-sm);
        background: var(--_bg);
        color: var(--_fg);
        font-size: var(--onn-font-size-caption);
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
      }

      /* ---- 상태색 ---- */
      .is-primary {
        --_tone: var(--onn-color-primary);
      }
      .is-success {
        --_tone: var(--onn-color-success);
      }
      .is-warning {
        --_tone: var(--onn-color-warning);
      }
      .is-danger {
        --_tone: var(--onn-color-danger);
      }
      .is-info {
        --_tone: var(--onn-color-info);
      }

      /* 연한 바탕: 상태색을 바탕색에 조금 섞는다 (글자 대비 4.5:1 을 지키는 만큼) */
      .is-toned {
        --_fg: var(--_tone);
        --_bg: color-mix(in srgb, var(--_tone) 8%, var(--onn-color-surface));
        --_border: color-mix(in srgb, var(--_tone) 35%, var(--onn-color-surface));
      }

      /* 채운 바탕 */
      .is-solid {
        --_fg: var(--onn-color-neutral-fg);
        --_bg: var(--onn-color-neutral);
        --_border: var(--onn-color-neutral);
      }
      .is-solid.is-toned {
        --_fg: var(--onn-color-surface);
        --_bg: var(--_tone);
        --_border: var(--_tone);
      }
      .is-solid.is-primary {
        --_fg: var(--onn-color-primary-fg);
      }
    `],Tt);Co([l({reflect:!0})],Fi.prototype,"tone",void 0);Co([l({reflect:!0})],Fi.prototype,"variant",void 0);Fi=Co([y("onn-badge")],Fi);var j=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const ao=n=>C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">${n}</svg>`,Fr={asc:ao(C`<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>`),desc:ao(C`<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>`),none:ao(C`<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>`)},Ne=n=>n==null?"":String(n),Mo=n=>{const e=Ne(n).trim();return/^\d+(\.\d+)?$/.test(e)?`${e}px`:e},Vo=n=>{const e=Ne(n).replace(/,/g,"").trim();return e===""?NaN:Number(e)},Ur=(n,e)=>{const t=Vo(n),o=Vo(e);return Number.isFinite(t)&&Number.isFinite(o)?t-o:Ne(n).localeCompare(Ne(e),"ko")};var Ft;let A=(Ft=class extends v{constructor(){super(...arguments),this.columns=[],this.rows=[],this.rowKey="",this.label="",this.sortKey="",this.sortDirection="asc",this.localSort=!1,this.selectable=!1,this.selected="",this.multiple=!1,this.selectedValues=[],this.fixedColumns=0,this.selectAllLabel="전체 선택",this.selectRowLabel="행 선택",this.emptyText="조회된 자료가 없습니다.",this.childColumns=[],this.childRows=[],this.focusedId=null,this.scrollable=!1,this.filled=!0,this.lefts=[],this.anchor=null,this.childObserver=new MutationObserver(()=>this.readChild()),this.sizeObserver=new ResizeObserver(()=>this.measure()),this.toggleAll=e=>{e.stopPropagation();const t=this.items;this.commit(t.every(({id:o})=>this.isSelected(o))?[]:t,null)},this.handleKeydown=e=>{const t=[...this.renderRoot.querySelectorAll(".row")],o=t.indexOf(e.target);let r=o;if(e.key==="ArrowDown")r=Math.min(o+1,t.length-1);else if(e.key==="ArrowUp")r=Math.max(o-1,0);else if(e.key==="Home")r=0;else if(e.key==="End")r=t.length-1;else if(e.key==="Enter"||e.key===" "){const i=this.items[o];this.multiple?this.toggle(i):this.commit([i],i)}else return;e.preventDefault(),t[r].focus()},this.handleFocusout=()=>{this.focusedId=null}}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0}),this.readChild()}firstUpdated(){this.sizeObserver.observe(this.base),this.sizeObserver.observe(this.table)}updated(){this.place()}readChild(){var r,i;const e=this.querySelector(":scope > table"),o=[...((i=(r=e==null?void 0:e.tHead)==null?void 0:r.rows[0])==null?void 0:i.cells)??[]].map((s,a)=>({key:s.getAttribute("key")||String(a),header:Ne(s.textContent).trim(),align:s.getAttribute("align")??"left",width:s.getAttribute("width")??void 0,sortable:s.hasAttribute("sortable")}));this.childColumns=o,this.childRows=[...(e==null?void 0:e.tBodies)??[]].flatMap(s=>[...s.rows]).map(s=>Object.fromEntries(o.map(({key:a},h)=>{var u;return[a,Ne((u=s.cells[h])==null?void 0:u.textContent).trim()]})))}measure(){const{base:e,table:t}=this;this.scrollable=e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth,this.filled=t.offsetHeight>=e.clientHeight,this.place()}place(){let e=0;const t=[...this.renderRoot.querySelectorAll("thead .is-fixed")].map(o=>{const r=e;return e+=o.getBoundingClientRect().width,r});t.join()!==this.lefts.join()&&(this.lefts=t)}get multi(){return this.selectable&&this.multiple}isSelected(e){return this.multiple?this.selectedValues.includes(e):e===this.selected}get cols(){return this.columns.length>0?this.columns:this.childColumns}get items(){const t=(this.columns.length>0?this.rows:this.childRows).map((i,s)=>({id:this.rowKey?Ne(i[this.rowKey]):String(s),row:i,index:s})),o=this.sortKey;if(!this.localSort||!this.cols.some(i=>i.key===o))return t;const r=this.sortDirection==="desc"?-1:1;return t.sort((i,s)=>r*Ur(i.row[o],s.row[o]))}render(){const e=this.cols,t=this.items,o=t.map(p=>p.id),r=o.filter(p=>this.isSelected(p)),i=[this.focusedId,r[0]].find(p=>p!=null&&o.includes(p))??o[0],s=Math.floor(this.fixedColumns),a=this.multi?1:0,h=p=>({classes:{"is-fixed":p<s,"is-edge":p===s-1&&s<e.length},left:p<s?`${this.lefts[p+a]}px`:void 0}),u=g({check:!0,"is-fixed":s>=1});return c`
      <div
        part="base"
        class=${g({base:!0,"is-filled":this.filled})}
        tabindex=${this.scrollable&&!this.selectable?"0":d}
      >
        <table part="table" aria-label=${this.label||d}>
          <colgroup>
            ${this.multi?c`<col />`:d}
            ${e.map(p=>c`<col style=${At({width:Mo(p.width)})} />`)}
          </colgroup>
          <thead>
            <tr>
              ${this.multi?c`<td part="header-cell" class=${u}>
                    <onn-checkbox
                      label=${this.selectAllLabel}
                      .checked=${t.length>0&&r.length===t.length}
                      .indeterminate=${r.length>0&&r.length<t.length}
                      ?disabled=${t.length===0}
                      @onn-change=${this.toggleAll}
                    ></onn-checkbox>
                  </td>`:d}
              ${e.map((p,f)=>this.headerCell(p,h(f)))}
            </tr>
          </thead>
          <tbody @keydown=${this.handleKeydown} @focusout=${this.handleFocusout}>
            ${t.map(p=>c`
                <tr
                  part="row"
                  class="row"
                  aria-selected=${this.selectable?String(this.isSelected(p.id)):d}
                  tabindex=${this.selectable?p.id===i?"0":"-1":d}
                  @click=${f=>this.press(p,f)}
                  @focus=${()=>this.focusedId=p.id}
                >
                  ${this.multi?c`<td
                        part="cell"
                        class=${u}
                        @mousedown=${f=>f.preventDefault()}
                        @click=${f=>this.pressCheck(p,f)}
                      >
                        <onn-checkbox
                          tabindex="-1"
                          label=${this.selectRowLabel}
                          .checked=${this.isSelected(p.id)}
                          @onn-change=${f=>{f.stopPropagation(),this.toggle(p)}}
                        ></onn-checkbox>
                      </td>`:d}
                  ${e.map((f,E)=>c`<td
                        part="cell"
                        class=${g({"is-center":f.align==="center","is-right":f.align==="right",...h(E).classes})}
                        style=${At({left:h(E).left})}
                      >
                        ${this.cell(f,p.row[f.key])}
                      </td>`)}
                </tr>
              `)}
            ${t.length===0&&e.length>0?c`<tr class="empty">
                  <td colspan=${e.length+a}>${this.emptyText}</td>
                </tr>`:d}
          </tbody>
        </table>
      </div>
    `}cell(e,t){const o=Ne(t);if(!e.badge||o==="")return o;const r=Object.hasOwn(e.badge,o)?e.badge[o]:"neutral";return c`<onn-badge tone=${r}>${o}</onn-badge>`}headerCell(e,{classes:t,left:o}){const r=At({left:o,minWidth:Mo(e.width)});if(!e.sortable)return c`<th part="header-cell" class=${g(t)} style=${r} scope="col">${e.header}</th>`;const i=e.key!==this.sortKey?"none":this.direction;return c`<th
      part="header-cell"
      class=${g({"is-sortable":!0,...t})}
      style=${r}
      scope="col"
      aria-sort=${i==="asc"?"ascending":i==="desc"?"descending":"none"}
    >
      <button class="sort" type="button" @click=${()=>this.sortBy(e.key)}>
        <span>${e.header}</span>${Fr[i]}
      </button>
    </th>`}get direction(){return this.sortDirection==="desc"?"desc":"asc"}sortBy(e){this.sortKey!==e?(this.sortKey=e,this.sortDirection="asc"):this.direction==="asc"?this.sortDirection="desc":(this.sortKey="",this.sortDirection="asc"),this.dispatchEvent(new CustomEvent("onn-sort",{detail:{key:this.sortKey,direction:this.sortDirection},bubbles:!0,composed:!0}))}press(e,t){var i;const o=this.items,r=o.findIndex(({id:s})=>s===this.anchor);if(this.multi&&t.shiftKey&&((i=getSelection())==null||i.removeAllRanges()),this.multiple&&t.shiftKey&&r>=0){const s=o.findIndex(({id:a})=>a===e.id);this.commit(o.slice(Math.min(r,s),Math.max(r,s)+1),e)}else this.multiple&&(t.ctrlKey||t.metaKey)?this.toggle(e):(this.anchor=e.id,this.commit([e],e))}pressCheck(e,t){t.stopPropagation(),t.target===t.currentTarget&&this.toggle(e)}toggle(e){this.anchor=e.id;const t=this.items.filter(({id:o})=>o!==e.id&&this.isSelected(o));this.commit(this.isSelected(e.id)?t:[...t,e],e)}commit(e,t){if(!this.selectable)return;const o=this.items.filter(({id:i})=>this.isSelected(i)).length;if(e.length===o&&e.every(({id:i})=>this.isSelected(i)))return;e.sort((i,s)=>i.index-s.index);const r=e.map(({id:i})=>i);this.multiple?this.selectedValues=r:this.selected=r[0],this.dispatchEvent(new CustomEvent("onn-select",{detail:{value:(t==null?void 0:t.id)??"",row:(t==null?void 0:t.row)??null,values:r,rows:e.map(({row:i})=>i)},bubbles:!0,composed:!0}))}},Ft.styles=[w,m`
      /* 호스트에 높이를 주면 상자가 그 높이를 다 쓰고 안에서 스크롤한다 */
      :host {
        display: flex;
        min-width: 0;
      }

      .base {
        flex: 1 1 auto;
        border: 1px solid var(--onn-color-border);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        overflow: auto;
      }
      .base:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }

      /* 칸마다 제 선을 갖는다 (collapse 로 하면 위에 붙은 제목 줄의 선이 따라오지 않는다) */
      table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-variant-numeric: tabular-nums;
      }

      th,
      td {
        padding: 0 var(--onn-space-1-5);
        border-bottom: 1px solid var(--onn-color-border);
        white-space: nowrap;
      }
      :is(th, td) + :is(th, td) {
        border-left: 1px solid var(--onn-color-border);
      }

      /* 제목 줄의 칸 (체크박스 칸은 열 제목이 아니라서 td 다) */
      thead :is(th, td) {
        position: sticky;
        top: 0;
        height: var(--onn-row-height-md);
        background: var(--onn-color-surface-header);
        font-weight: 500;
      }
      th.is-sortable {
        padding: 0;
      }

      .sort {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--onn-space-1);
        width: 100%;
        height: calc(var(--onn-row-height-md) - 1px);
        margin: 0;
        padding: 0 var(--onn-space-1-5);
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .sort:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }
      .sort svg {
        width: 0.75rem;
        height: 0.75rem;
        color: var(--onn-color-muted-fg);
      }
      [aria-sort='ascending'] .sort svg,
      [aria-sort='descending'] .sort svg {
        color: var(--onn-color-fg);
      }

      td {
        height: var(--onn-row-height-sm);
        background: var(--onn-color-surface);
      }
      td.is-center {
        text-align: center;
      }
      td.is-right {
        text-align: right;
      }
      /* 표가 상자를 다 채우면 마지막 행의 선이 상자의 테두리와 겹치지 않게 뺀다 */
      .is-filled tbody tr:last-child td {
        border-bottom: 0;
      }

      .row:hover td {
        background: var(--onn-color-surface-hover);
      }
      .row[aria-selected='true'] td {
        background: var(--onn-color-primary-subtle);
      }
      :host([selectable]) .row {
        cursor: pointer;
      }
      /* 행의 포커스 테두리는 칸마다 그린다 (행에 그리면 고정된 칸에 가려진다) */
      .row:focus-visible {
        outline: none;
      }
      .row:focus-visible td {
        box-shadow:
          inset 0 2px var(--onn-color-ring),
          inset 0 -2px var(--onn-color-ring),
          inset var(--_ring-left, 0) 0 var(--onn-color-ring),
          inset var(--_ring-right, 0) 0 var(--onn-color-ring);
      }
      td:first-child {
        --_ring-left: 2px;
      }
      td:last-child {
        --_ring-right: -2px;
      }

      /* 고정 열: 가로로 스크롤해도 왼쪽에 붙어 있다 (자리는 left 로 준다) */
      td.is-fixed {
        position: sticky;
      }
      /* 고정된 제목 칸은 그 밑을 지나가는 제목 칸과 고정 칸(뒤에 그려진다)보다 위에 온다 */
      thead .is-fixed {
        z-index: 1;
      }
      .is-edge {
        border-right: 1px solid var(--onn-color-border-control);
      }
      .is-edge + :is(th, td) {
        border-left: 0;
      }

      /* 체크박스 열: 내용만큼만 차지한다 */
      .check {
        left: 0;
        width: 1px;
      }
      /* 글자 줄에 놓이면 위아래가 어긋난다 */
      .check onn-checkbox {
        display: flex;
      }

      .empty td {
        padding: var(--onn-space-6) var(--onn-space-2);
        color: var(--onn-color-muted-fg);
        text-align: center;
      }
    `],Ft);j([l({attribute:!1})],A.prototype,"columns",void 0);j([l({attribute:!1})],A.prototype,"rows",void 0);j([l({attribute:"row-key"})],A.prototype,"rowKey",void 0);j([l()],A.prototype,"label",void 0);j([l({attribute:"sort-key"})],A.prototype,"sortKey",void 0);j([l({attribute:"sort-direction"})],A.prototype,"sortDirection",void 0);j([l({type:Boolean,attribute:"local-sort"})],A.prototype,"localSort",void 0);j([l({type:Boolean,reflect:!0})],A.prototype,"selectable",void 0);j([l()],A.prototype,"selected",void 0);j([l({type:Boolean})],A.prototype,"multiple",void 0);j([l({attribute:!1})],A.prototype,"selectedValues",void 0);j([l({type:Number,attribute:"fixed-columns"})],A.prototype,"fixedColumns",void 0);j([l({attribute:"select-all-label"})],A.prototype,"selectAllLabel",void 0);j([l({attribute:"select-row-label"})],A.prototype,"selectRowLabel",void 0);j([l({attribute:"empty-text"})],A.prototype,"emptyText",void 0);j([b()],A.prototype,"childColumns",void 0);j([b()],A.prototype,"childRows",void 0);j([b()],A.prototype,"focusedId",void 0);j([b()],A.prototype,"scrollable",void 0);j([b()],A.prototype,"filled",void 0);j([b()],A.prototype,"lefts",void 0);j([O(".base")],A.prototype,"base",void 0);j([O("table")],A.prototype,"table",void 0);A=j([y("onn-data-table")],A);var er=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ut;let uo=(Ut=class extends v{constructor(){super(...arguments),this.label="현재 위치",this.handleSlotChange=e=>{const t=e.target.assignedElements();t.forEach((o,r)=>{r===t.length-1?o.setAttribute("aria-current","page"):o.getAttribute("aria-current")==="page"&&o.removeAttribute("aria-current")})}}render(){return c`
      <nav part="base" class="base" aria-label=${this.label}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </nav>
    `}},Ut.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        color: var(--onn-color-muted-fg);
      }

      /* 넣은 항목의 모양은 문서의 링크 색보다 앞선다 — 어느 화면에서나 같은 모양이다 */
      ::slotted(*) {
        display: inline-flex;
        align-items: center;
        border-radius: var(--onn-radius-sm);
        color: inherit !important;
        font-weight: 400;
        text-decoration: none !important;
        white-space: nowrap;
      }
      ::slotted(a:hover) {
        text-decoration: underline !important;
      }
      ::slotted(a:focus-visible) {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 1px;
      }
      ::slotted(:last-child) {
        color: var(--onn-color-fg) !important;
        font-weight: 600;
      }

      /* 구분 그림: 글자가 아니라 선으로 그린 꺾쇠 (읽히지 않는다) */
      ::slotted(:not(:last-child))::after {
        content: '';
        flex: none;
        box-sizing: border-box;
        width: 5px;
        height: 5px;
        margin: 0 var(--onn-space-1-5);
        border-top: 1px solid var(--onn-color-muted-fg);
        border-right: 1px solid var(--onn-color-muted-fg);
        transform: rotate(45deg);
      }
    `],Ut);er([l()],uo.prototype,"label",void 0);uo=er([y("onn-breadcrumb")],uo);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const tr=Symbol.for(""),Kr=n=>{if((n==null?void 0:n.r)===tr)return n==null?void 0:n._$litStatic$},Dt=(n,...e)=>({_$litStatic$:e.reduce((t,o,r)=>t+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+n[r+1],n[0]),r:tr}),Lo=new Map,Hr=n=>(e,...t)=>{const o=t.length;let r,i;const s=[],a=[];let h,u=0,p=!1;for(;u<o;){for(h=e[u];u<o&&(i=t[u],(r=Kr(i))!==void 0);)h+=r+e[++u],p=!0;u!==o&&a.push(i),s.push(h),u++}if(u===o&&s.push(e[o]),p){const f=s.join("$$lit$$");(e=Lo.get(f))===void 0&&(s.raw=s,Lo.set(f,e=s)),t=a}return n(e,...t)},No=Hr(c);var eo=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Io=[Dt`h1`,Dt`h2`,Dt`h3`,Dt`h4`,Dt`h5`,Dt`h6`];var Kt;let Di=(Kt=class extends v{constructor(){super(...arguments),this.heading="",this.level=1,this.hasEnd=!1,this.handleSlotChange=e=>{this.hasEnd=e.target.assignedElements().length>0}}render(){const e=Io[this.level-1]??Io[0];return No`
      <div part="base" class="base">
        ${this.heading?No`<${e} part="heading" class="heading">${this.heading}</${e}>`:""}
        <div part="end" class=${g({end:!0,"is-empty":!this.hasEnd})}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}},Kt.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--onn-space-1) var(--onn-space-3);
        min-height: var(--onn-control-height-md);
      }

      .heading {
        margin: 0;
        color: var(--onn-color-fg);
        font-size: var(--onn-font-size-heading);
        font-weight: 700;
        white-space: nowrap;
      }

      /* 줄이 넘어가도 오른쪽에 붙는다 */
      .end {
        display: flex;
        align-items: center;
        gap: var(--onn-space-2);
        margin-left: auto;
      }
      .end.is-empty {
        display: none;
      }
    `],Kt);eo([l()],Di.prototype,"heading",void 0);eo([l({type:Number})],Di.prototype,"level",void 0);eo([b()],Di.prototype,"hasEnd",void 0);Di=eo([y("onn-page-header")],Di);var to=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Ht;let _i=(Ht=class extends v{constructor(){super(...arguments),this.label="",this.hasStart=!1,this.hasEnd=!1,this.handleStartChange=e=>{this.hasStart=e.target.assignedElements().length>0},this.handleEndChange=e=>{this.hasEnd=e.target.assignedElements().length>0}}render(){return c`
      <div
        part="base"
        class="base"
        role=${le(this.label?"group":void 0)}
        aria-label=${le(this.label||void 0)}
      >
        <div part="start" class=${g({start:!0,"is-empty":!this.hasStart})}>
          <slot @slotchange=${this.handleStartChange}></slot>
        </div>
        <div part="end" class=${g({end:!0,"is-empty":!this.hasEnd})}>
          <slot name="end" @slotchange=${this.handleEndChange}></slot>
        </div>
      </div>
    `}},Ht.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--onn-space-1) var(--onn-space-2);
        min-height: var(--onn-control-height-sm);
        color: var(--onn-color-fg);
      }

      .start,
      .end {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--onn-space-1);
      }
      /* 줄이 넘어가도 오른쪽에 붙는다 */
      .end {
        justify-content: flex-end;
        margin-left: auto;
      }
      .is-empty {
        display: none;
      }
    `],Ht);to([l()],_i.prototype,"label",void 0);to([b()],_i.prototype,"hasStart",void 0);to([b()],_i.prototype,"hasEnd",void 0);_i=to([y("onn-toolbar")],_i);var Oo=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Wt;let Ui=(Wt=class extends v{constructor(){super(...arguments),this.align="end",this.hasInfo=!1,this.handleInfoChange=e=>{this.hasInfo=e.target.assignedElements().length>0}}render(){const e={base:!0,"is-start":this.align==="start","is-center":this.align==="center"};return c`
      <div part="base" class=${g(e)}>
        <div part="info" class=${g({info:!0,"is-empty":!this.hasInfo})}>
          <slot name="info" @slotchange=${this.handleInfoChange}></slot>
        </div>
        <div part="actions" class="actions"><slot></slot></div>
      </div>
    `}},Wt.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--onn-space-2);
        padding: var(--onn-space-2) 0;
        border-top: 1px solid var(--onn-color-border);
      }

      .info {
        color: var(--onn-color-muted-fg);
      }
      .info.is-empty {
        display: none;
      }

      /* 줄이 넘어가도 버튼은 모으는 쪽에 붙는다 */
      .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: var(--onn-space-2);
        margin-left: auto;
      }

      /* 버튼을 왼쪽에: 알림 글이 오른쪽 끝으로 간다 */
      .is-start .actions {
        order: -1;
        justify-content: flex-start;
        margin-left: 0;
      }
      .is-start .info {
        margin-left: auto;
      }

      .is-center .actions {
        justify-content: center;
        margin-right: auto;
      }
    `],Wt);Oo([l({reflect:!0})],Ui.prototype,"align",void 0);Oo([b()],Ui.prototype,"hasInfo",void 0);Ui=Oo([y("onn-form-actions")],Ui);var Pi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Wr="220px",Qr=n=>{const e=String(n??"").trim();return/^\d+(\.\d+)?$/.test(e)?`${e}px`:e!==""&&CSS.supports("width",e)?e:Wr},Yr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
  <path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>`;var Qt;let hi=(Qt=class extends v{constructor(){super(...arguments),this.sidebarCollapsed=!1,this.sidebarWidth=220,this.navLabel="주 메뉴",this.hasSidebar=!1,this.handleSidebarChange=e=>{this.hasSidebar=e.target.assignedElements().length>0},this.toggle=()=>{this.sidebarCollapsed=!this.sidebarCollapsed,this.dispatchEvent(new CustomEvent("onn-sidebar-toggle",{detail:{collapsed:this.sidebarCollapsed},bubbles:!0,composed:!0}))}}render(){const e=!this.sidebarCollapsed,t=this.hasSidebar&&e,o=`${t?Qr(this.sidebarWidth):"0"} minmax(0, 1fr)`;return c`
      <div class="base" style="grid-template-columns: ${o}">
        <header part="header">
          ${this.hasSidebar?c`<button
                part="toggle"
                class="toggle"
                type="button"
                aria-label=${e?"메뉴 접기":"메뉴 펴기"}
                aria-expanded=${e?"true":"false"}
                aria-controls="sidebar"
                @click=${this.toggle}
              >
                ${Yr}
              </button>`:d}
          <div class="brand"><slot name="brand"></slot></div>
          <div class="end"><slot name="header"></slot></div>
        </header>
        <nav
          part="sidebar"
          id="sidebar"
          aria-label=${this.navLabel}
          ?hidden=${!t}
        >
          <slot name="sidebar" @slotchange=${this.handleSidebarChange}></slot>
        </nav>
        <main part="main"><slot></slot></main>
      </div>
    `}},Qt.styles=[w,m`
      :host {
        display: block;
        height: 100%;
      }

      .base {
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        height: 100%;
        color: var(--onn-color-fg);
      }

      header {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        gap: var(--onn-space-2);
        height: 2.5rem;
        padding: 0 var(--onn-space-2);
        border-bottom: 1px solid var(--onn-color-border);
        background: var(--onn-color-surface);
      }

      .toggle {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: var(--onn-control-height-sm);
        height: var(--onn-control-height-sm);
        padding: 0;
        border: 0;
        border-radius: var(--onn-radius);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .toggle:hover {
        background: var(--onn-color-surface-hover);
      }
      .toggle:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 1px;
      }
      .toggle svg {
        width: 1rem;
        height: 1rem;
      }

      .brand,
      .end {
        display: flex;
        align-items: center;
        gap: var(--onn-space-2);
        white-space: nowrap;
      }
      .brand {
        font-weight: 700;
      }
      .end {
        margin-left: auto;
      }

      nav {
        grid-column: 1;
        min-width: 0;
        overflow-y: auto;
        border-right: 1px solid var(--onn-color-border);
        background: var(--onn-color-surface);
      }

      main {
        grid-column: 2;
        overflow: auto;
        background: var(--onn-color-page-bg);
      }
    `],Qt);Pi([l({type:Boolean,reflect:!0,attribute:"sidebar-collapsed"})],hi.prototype,"sidebarCollapsed",void 0);Pi([l({attribute:"sidebar-width"})],hi.prototype,"sidebarWidth",void 0);Pi([l({attribute:"nav-label"})],hi.prototype,"navLabel",void 0);Pi([b()],hi.prototype,"hasSidebar",void 0);hi=Pi([y("onn-app-shell")],hi);var lt=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Gr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="m9 6 6 6-6 6"/></svg>`;var Yt,Re,me,$,fo,vo,ir,ki,Ni,ht,bo,Ii,go,mo,Gt;let Pe=(Gt=class extends v{constructor(){super(...arguments);gi(this,$);gi(this,Yt);gi(this,Re);gi(this,me);this.items=[],this.value="",this.expanded=[],this.label="",this.leafOnly=!1,this.disabled=!1,this.focused="",dt(this,Yt,""),dt(this,Re,new Map),dt(this,me,[]),this.handleClick=t=>{var a,h;if(this.disabled)return;const o=t.target,r=D(this,$,Ii).call(this,t),i=r===void 0?void 0:Y(this,Re).get(r);if(r===void 0||!i)return;if(!o.closest(".toggle")||!i.hasChildren)return D(this,$,Ni).call(this,r);const s=D(this,$,bo).call(this,r);i.open&&((h=s==null?void 0:s.nextElementSibling)!=null&&h.contains(((a=this.shadowRoot)==null?void 0:a.activeElement)??null))&&s.focus(),D(this,$,ki).call(this,r)},this.handleKeydown=t=>{if(this.disabled||t.ctrlKey||t.altKey||t.metaKey)return;const o=D(this,$,Ii).call(this,t),r=o===void 0?void 0:Y(this,Re).get(o);if(o===void 0||!r)return;const i=Y(this,me).indexOf(o),a={ArrowDown:()=>D(this,$,ht).call(this,Y(this,me)[i+1]),ArrowUp:()=>D(this,$,ht).call(this,Y(this,me)[i-1]),Home:()=>D(this,$,ht).call(this,Y(this,me)[0]),End:()=>D(this,$,ht).call(this,Y(this,me).at(-1)),ArrowRight:()=>{if(r.hasChildren){if(r.open)return D(this,$,ht).call(this,r.item.children[0].value);D(this,$,ki).call(this,o)}},ArrowLeft:()=>{if(r.open)D(this,$,ki).call(this,o);else if(r.parent!==null)return D(this,$,ht).call(this,r.parent)},Enter:()=>D(this,$,Ni).call(this,o)," ":()=>D(this,$,Ni).call(this,o)}[t.key];a&&(t.preventDefault(),a())},this.handleFocusIn=t=>{this.focused=D(this,$,Ii).call(this,t)??""},this.handleFocusOut=()=>{this.focused=""}}willUpdate(t){if(!t.has("value")&&!t.has("items")||this.value===Y(this,Yt))return;const o=D(this,$,fo).call(this,this.value);if(!o)return;dt(this,Yt,this.value);const r=o.filter(i=>!this.expanded.includes(i));r.length>0&&(this.expanded=[...this.expanded,...r])}focus(t){var o,r;(r=(o=this.renderRoot)==null?void 0:o.querySelector('.node[tabindex="0"]'))==null||r.focus(t)}render(){dt(this,Re,new Map),dt(this,me,[]),D(this,$,mo).call(this,this.items??[],null,!0);const t=[this.focused,this.value].find(o=>Y(this,me).includes(o))??Y(this,me)[0];return c`
      <div
        part="base"
        class="base"
        role="tree"
        aria-label=${this.label||d}
        aria-disabled=${this.disabled?"true":d}
        @click=${this.handleClick}
        @keydown=${this.handleKeydown}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
      >
        ${D(this,$,go).call(this,this.items??[],1,t)}
      </div>
    `}},Yt=new WeakMap,Re=new WeakMap,me=new WeakMap,$=new WeakSet,fo=function(t,o=this.items??[],r=[]){for(const i of o){if(i.value===t)return r;const s=D(this,$,fo).call(this,t,i.children??[],[...r,i.value]);if(s)return s}return null},vo=function(t,o){this.dispatchEvent(new CustomEvent(t,{detail:o,bubbles:!0,composed:!0}))},ir=function(t){const o=Y(this,Re).get(t);!o||o.item.disabled||(this.value=t,D(this,$,vo).call(this,"onn-select",{value:t,item:o.item}))},ki=function(t){const o=this.expanded.includes(t);this.expanded=o?this.expanded.filter(r=>r!==t):[...this.expanded,t],D(this,$,vo).call(this,"onn-toggle",{value:t,expanded:!o})},Ni=function(t){const o=Y(this,Re).get(t);o&&(this.leafOnly&&o.hasChildren?D(this,$,ki).call(this,t):D(this,$,ir).call(this,t))},ht=function(t){var o;t!==void 0&&((o=D(this,$,bo).call(this,t))==null||o.focus())},bo=function(t){return[...this.renderRoot.querySelectorAll(".node")].find(o=>o.dataset.value===t)},Ii=function(t){var o;return(o=t.target.closest(".node"))==null?void 0:o.dataset.value},go=function(t,o,r){return t.map((i,s)=>{const a=Y(this,Re).get(i.value),h=!i.disabled&&!(this.leafOnly&&a.hasChildren),u=i.value===this.value;return c`
        <div
          part="item"
          class=${g({node:!0,"is-selected":u&&h,"is-disabled":!!i.disabled})}
          role="treeitem"
          data-value=${i.value}
          aria-level=${o}
          aria-setsize=${t.length}
          aria-posinset=${s+1}
          aria-expanded=${a.hasChildren?String(a.open):d}
          aria-selected=${h?String(u):d}
          aria-disabled=${i.disabled?"true":d}
          tabindex=${this.disabled?d:i.value===r?0:-1}
          style="padding-left: calc(var(--onn-space-1) + ${o-1} * var(--onn-space-4))"
        >
          <span part="toggle" class="toggle" aria-hidden="true">${a.hasChildren?Gr:d}</span>
          <span part="label" class="label">${i.label}</span>
        </div>
        ${a.open?c`<div part="group" role="group">
              ${D(this,$,go).call(this,i.children,o+1,r)}
            </div>`:d}
      `})},mo=function(t,o,r){var i;for(const s of t){const a=(((i=s.children)==null?void 0:i.length)??0)>0,h=a&&this.expanded.includes(s.value);Y(this,Re).set(s.value,{item:s,parent:o,hasChildren:a,open:h}),r&&Y(this,me).push(s.value),a&&D(this,$,mo).call(this,s.children,s.value,r&&h)}},Gt.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        color: var(--onn-color-fg);
      }

      .node {
        display: flex;
        align-items: center;
        height: var(--onn-row-height-sm);
        padding-right: var(--onn-space-1);
        border-radius: var(--onn-radius-sm);
        cursor: pointer;
      }
      .node:hover {
        background: var(--onn-color-surface-hover);
      }
      .node.is-selected {
        background: var(--onn-color-primary-subtle);
        font-weight: 600;
      }
      .node.is-disabled {
        background: transparent;
        color: var(--onn-color-disabled-fg);
        cursor: default;
      }
      .node:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }

      .toggle {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: var(--onn-space-4);
        height: 100%;
        color: var(--onn-color-muted-fg);
      }
      .toggle svg {
        width: 0.75rem;
        height: 0.75rem;
      }
      .node[aria-expanded='true'] .toggle svg {
        transform: rotate(90deg);
      }

      /* 트리 전체를 쓸 수 없음: 무엇이 골라져 있는지는 회색 바탕과 굵은 글자로 남긴다 */
      :host([disabled]) .node {
        background: none;
        color: var(--onn-color-disabled-fg);
        cursor: default;
      }
      :host([disabled]) .node.is-selected {
        background: var(--onn-color-disabled-bg);
      }
      :host([disabled]) .toggle {
        color: inherit;
      }

      .label {
        flex: 1 1 auto;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `],Gt);lt([l({attribute:!1})],Pe.prototype,"items",void 0);lt([l()],Pe.prototype,"value",void 0);lt([l({attribute:!1})],Pe.prototype,"expanded",void 0);lt([l()],Pe.prototype,"label",void 0);lt([l({type:Boolean,attribute:"leaf-only"})],Pe.prototype,"leafOnly",void 0);lt([l({type:Boolean,reflect:!0})],Pe.prototype,"disabled",void 0);lt([b()],Pe.prototype,"focused",void 0);Pe=lt([y("onn-tree")],Pe);var io=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Xt;let Ai=(Xt=class extends v{constructor(){super(),this.orientation="horizontal",this.align="center",this.text="",this.readText=()=>{var t,o;const e=((o=(t=this.renderRoot)==null?void 0:t.querySelector("slot"))==null?void 0:o.assignedNodes({flatten:!0}))??[];this.text=e.map(r=>r.textContent).join("").replace(/\s+/g," ").trim()},new MutationObserver(this.readText).observe(this,{subtree:!0,childList:!0,characterData:!0})}render(){const e=this.orientation==="vertical"?"":this.text;return c`<div
      part="base"
      class=${g({base:!0,"has-text":!!e})}
      role="separator"
      aria-orientation=${this.orientation==="vertical"?"vertical":d}
      aria-label=${e||d}
    >
      <span part="label" class="label"><slot @slotchange=${this.readText}></slot></span>
    </div>`}},Xt.styles=[w,m`
      :host {
        display: block;
      }
      .base {
        height: 1px;
        background: var(--onn-color-border);
      }
      .label {
        display: none;
      }

      /* 글이 있는 가로선: 글의 양옆으로 선이 나뉜다. 글이 길면 말줄임표가 되고 선은 조금 남는다 */
      .base.has-text {
        display: flex;
        align-items: center;
        gap: var(--onn-space-2);
        height: auto;
        background: none;
      }
      .has-text::before,
      .has-text::after {
        content: '';
        flex: 1 0 var(--onn-space-4);
        height: 1px;
        background: var(--onn-color-border);
      }
      :host([align='start']) .has-text::before,
      :host([align='end']) .has-text::after {
        content: none;
      }
      .has-text .label {
        display: block;
        overflow: hidden;
        color: var(--onn-color-muted-fg);
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* 세로선: 줄(flex · grid) 안에서는 줄의 높이만큼 늘어나고, 글 줄 안에서는 글자 높이다 */
      :host([orientation='vertical']) {
        display: inline-flex;
        align-self: stretch;
        width: 1px;
        min-height: 1em;
        /* 글 줄 안에서 한글 글자의 위아래와 맞는 자리 (기준선에 놓으면 위로 솟고, middle 은 2px 쯤 처진다) */
        vertical-align: -0.125em;
      }
      :host([orientation='vertical']) .base {
        flex: 1;
        height: auto;
      }
    `],Xt);io([l({reflect:!0})],Ai.prototype,"orientation",void 0);io([l({reflect:!0})],Ai.prototype,"align",void 0);io([b()],Ai.prototype,"text",void 0);Ai=io([y("onn-divider")],Ai);var Ot=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Xr=["primary","success","warning","danger"];var Zt;let nt=(Zt=class extends v{constructor(){super(...arguments),this.value=0,this.max=100,this.label="진행률",this.showValue=!1,this.indeterminate=!1,this.tone="primary"}render(){const e=Number.isFinite(this.max)&&this.max>0?this.max:100,t=Math.min(Math.max(Number.isFinite(this.value)?this.value:0,0),e),o=t/e,r=`${Math.round(o*100)}%`,i=!this.indeterminate,s=Xr.includes(this.tone)?this.tone:"primary";return c`
      <div
        part="track"
        class="track"
        role="progressbar"
        aria-label=${this.label}
        aria-valuemin="0"
        aria-valuemax=${e}
        aria-valuenow=${i?t:d}
        aria-valuetext=${i?r:d}
      >
        <div
          part="bar"
          class=${g({bar:!0,[`is-${s}`]:!0,"is-moving":!i})}
          style=${i?`width:${o*100}%`:d}
        ></div>
      </div>
      ${this.showValue&&i?c`<span part="value" class="value" aria-hidden="true"
            ><span class="sizer">100%</span><span>${r}</span></span
          >`:d}
    `}},Zt.styles=[w,m`
      :host {
        display: flex;
        align-items: center;
        gap: var(--onn-space-2);
      }

      .track {
        flex: 1;
        height: 0.375rem;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius-pill);
        background: var(--onn-color-surface-hover);
        overflow: hidden;
      }

      .bar {
        height: 100%;
        border-radius: var(--onn-radius-pill);
        background: var(--onn-color-primary);
      }
      .is-success {
        background: var(--onn-color-success);
      }
      .is-warning {
        background: var(--onn-color-warning);
      }
      .is-danger {
        background: var(--onn-color-danger);
      }

      /* 얼마나 걸릴지 모를 때: 조각이 왼쪽 밖에서 오른쪽 밖으로 지나간다 */
      .is-moving {
        width: 40%;
        animation: onn-progress-slide 1.2s ease-in-out infinite;
      }
      @keyframes onn-progress-slide {
        from {
          transform: translateX(-100%);
        }
        to {
          transform: translateX(250%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .is-moving {
          width: 100%;
          opacity: 0.5;
          animation: none;
        }
      }

      /* 값 글자: 100% 가 들어가는 자리를 늘 차지한다 (값이 바뀌어도 길의 너비가 그대로다) */
      .value {
        display: inline-grid;
        justify-items: end;
        color: var(--onn-color-fg);
        font-size: var(--onn-font-size-caption);
        font-variant-numeric: tabular-nums;
        line-height: 1;
        white-space: nowrap;
      }
      .value > * {
        grid-area: 1 / 1;
      }
      .sizer {
        visibility: hidden;
      }
    `],Zt);Ot([l({type:Number})],nt.prototype,"value",void 0);Ot([l({type:Number})],nt.prototype,"max",void 0);Ot([l()],nt.prototype,"label",void 0);Ot([l({type:Boolean,attribute:"show-value"})],nt.prototype,"showValue",void 0);Ot([l({type:Boolean})],nt.prototype,"indeterminate",void 0);Ot([l()],nt.prototype,"tone",void 0);nt=Ot([y("onn-progress")],nt);var zi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Zr=["text","rect","circle"],qo=n=>{const e=String(n??"").trim();return/^\d+(\.\d+)?$/.test(e)?`${e}px`:/[\d(]/.test(e)&&CSS.supports("width",e)?e:void 0};var Jt;let pi=(Jt=class extends v{constructor(){super(...arguments),this.shape="text",this.width="",this.height="",this.lines=1}render(){const e=Zr.includes(this.shape)?this.shape:"text",t=e==="text"?Math.max(1,Math.floor(this.lines)||1):1,o=qo(this.width),r=e==="circle"?void 0:qo(this.height);return c`<div class="wrap is-${e}" aria-hidden="true" style=${o?`width:${o}`:d}>
      ${Array.from({length:t},()=>c`<span part="base" class="piece" style=${r?`height:${r}`:d}></span>`)}
    </div>`}},Jt.styles=[w,m`
      :host {
        display: block;
      }

      .wrap {
        display: grid;
        gap: var(--onn-space-1-5);
      }
      .piece {
        height: var(--onn-font-size);
        border-radius: var(--onn-radius-sm);
        background: var(--onn-color-border);
        animation: onn-skeleton-pulse 1.5s ease-in-out infinite;
      }
      /* 문단의 끝처럼: 여러 줄이면 마지막 줄이 짧다 */
      .piece:last-child:not(:first-child) {
        width: 60%;
      }

      .is-rect .piece {
        height: var(--onn-control-height-sm);
        border-radius: var(--onn-radius);
      }

      .is-circle {
        width: var(--onn-control-height-sm);
      }
      .is-circle .piece {
        height: auto;
        aspect-ratio: 1;
        border-radius: 50%;
      }

      @keyframes onn-skeleton-pulse {
        50% {
          opacity: 0.4;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .piece {
          animation: none;
        }
      }
    `],Jt);zi([l()],pi.prototype,"shape",void 0);zi([l()],pi.prototype,"width",void 0);zi([l()],pi.prototype,"height",void 0);zi([l({type:Number})],pi.prototype,"lines",void 0);pi=zi([y("onn-skeleton")],pi);var xe=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Jr=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,or={fromAttribute:n=>(n??"").split(",").map(e=>e.trim()).filter(e=>e!=="")};var bt;let ce=(bt=class extends v{constructor(){super(),this.value=[],this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.invalid=!1,this.label="",this.description="",this.options=[],this.orientation="horizontal",this.childItems=[],this.formDisabled=!1,this.readChildren=()=>{this.childItems=xt(this)},this.handleClick=e=>{this.readonly&&e.preventDefault()},this.handleChange=e=>{const t=e.target,o=this.items,r=o[Number(t.dataset.index)];if(!r||r.disabled||this.blocked||this.readonly){this.requestUpdate();return}const i=this.values,s=new Set(i);t.checked?s.add(r.value):s.delete(r.value);const a=new Set(o.map(h=>h.value));this.value=[...o.filter(h=>s.has(h.value)).map(h=>h.value),...i.filter(h=>!a.has(h))],this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0}))},this.internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}focus(e){var t;(t=this.boxes.find(o=>!o.disabled))==null||t.focus(e)}formDisabledCallback(e){this.formDisabled=e}formResetCallback(){this.value=or.fromAttribute(this.getAttribute("value"))}get blocked(){return this.disabled||this.formDisabled}get items(){return this.options.length>0?this.options:this.childItems}get values(){return Array.isArray(this.value)?this.value:[]}get boxes(){return[...this.renderRoot.querySelectorAll("input")]}updated(){const e=this.values;if(this.name&&e.length>0){const t=new FormData;for(const o of e)t.append(this.name,o);this.internals.setFormValue(t)}else this.internals.setFormValue(null);this.required&&e.length===0?this.internals.setValidity({valueMissing:!0},"하나 이상 골라야 합니다.",this.boxes[0]):this.internals.setValidity({})}render(){const e=this.values,t=[this.required?"필수":"",this.description].filter(Boolean).join(" ");return c`
      <div
        part="base"
        class=${g({group:!0,"is-readonly":this.readonly,"is-invalid":this.invalid})}
        role="group"
        aria-label=${this.label||d}
        aria-describedby=${t?"description":d}
        @click=${this.handleClick}
        @change=${this.handleChange}
      >
        ${this.items.map((o,r)=>{const i=this.blocked||(o.disabled??!1);return c`
            <label class=${g({item:!0,"is-blocked":i})}>
              <input
                type="checkbox"
                data-index=${r}
                .checked=${ye(e.includes(o.value))}
                ?disabled=${i}
                aria-invalid=${this.invalid?"true":d}
                aria-readonly=${this.readonly?"true":d}
              />
              <span part="control" class="box" aria-hidden="true">${Jr}</span>
              <span part="label" class="text">${o.label}</span>
            </label>
          `})}
      </div>
      ${t?c`<span id="description" class="description">${t}</span>`:d}
    `}},bt.formAssociated=!0,bt.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .group {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: var(--onn-space-1) var(--onn-space-3);
      }
      :host([orientation='vertical']) .group {
        flex-direction: column;
      }

      .item {
        position: relative;
        display: inline-flex;
        align-items: flex-start;
        gap: var(--onn-space-1);
        color: var(--onn-color-fg);
        cursor: pointer;
      }
      .group.is-readonly .item {
        cursor: default;
      }
      /* 비활성이 읽기 전용보다 우선한다 */
      .group .item.is-blocked {
        cursor: not-allowed;
      }

      /* 실제 input 은 상자 위에 투명하게 겹쳐 둔다 (포커스 · 화면낭독기의 위치) */
      input {
        position: absolute;
        top: 0.125rem;
        left: 0;
        width: 0.875rem;
        height: 0.875rem;
        margin: 0;
        opacity: 0;
        cursor: inherit;
      }

      .box {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 0.875rem;
        height: 0.875rem;
        /* 글자 한 줄(18px)의 가운데에 오게 한다 */
        margin-top: 0.125rem;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius-sm);
        background: var(--onn-color-surface);
        color: var(--onn-color-primary-fg);
        transition:
          background-color var(--onn-duration),
          border-color var(--onn-duration);
      }
      .box svg {
        display: none;
        width: 0.625rem;
        height: 0.625rem;
      }
      input:checked ~ .box {
        border-color: var(--onn-color-primary);
        background: var(--onn-color-primary);
      }
      input:checked ~ .box svg {
        display: block;
      }
      input:focus-visible ~ .box {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      .group.is-readonly .box {
        border-color: var(--onn-color-border-control);
        background: var(--onn-color-surface-header);
        color: var(--onn-color-fg);
      }
      .group.is-invalid .box {
        border-color: var(--onn-color-danger);
      }
      .group input:disabled ~ .box {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      input:disabled ~ .text {
        color: var(--onn-color-disabled-fg);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],bt);xe([l({converter:or})],ce.prototype,"value",void 0);xe([l({reflect:!0})],ce.prototype,"name",void 0);xe([l({type:Boolean,reflect:!0})],ce.prototype,"disabled",void 0);xe([l({type:Boolean,reflect:!0})],ce.prototype,"readonly",void 0);xe([l({type:Boolean,reflect:!0})],ce.prototype,"required",void 0);xe([l({type:Boolean,reflect:!0})],ce.prototype,"invalid",void 0);xe([l()],ce.prototype,"label",void 0);xe([l()],ce.prototype,"description",void 0);xe([l({attribute:!1})],ce.prototype,"options",void 0);xe([l({reflect:!0})],ce.prototype,"orientation",void 0);xe([b()],ce.prototype,"childItems",void 0);xe([b()],ce.prototype,"formDisabled",void 0);ce=xe([y("onn-checkbox-group")],ce);var J=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},Qe;let U=(Qe=class extends v{constructor(){super(),this.start="",this.end="",this.startName="",this.endName="",this.min="",this.max="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.invalid=!1,this.label="",this.description="",this.formDisabled=!1,this.handleInput=()=>{const[e,t]=this.pickers;this.start=(e==null?void 0:e.value)??"",this.end=(t==null?void 0:t.value)??""},this.handleFocusout=()=>{this.syncValidity()},this.handleChange=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent("onn-change",{detail:{start:this.start,end:this.end},bubbles:!0,composed:!0}))},this.handleKeydown=e=>{var t;e.key==="Enter"&&(this.syncValidity(),(t=this.form)==null||t.requestSubmit())},this.internals=this.attachInternals()}get form(){return this.internals.form}get validationMessage(){return this.syncValidity(),this.internals.validationMessage}checkValidity(){return this.syncValidity(),this.internals.checkValidity()}reportValidity(){return this.syncValidity(),this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.start=this.getAttribute("start")??"",this.end=this.getAttribute("end")??"";for(const e of this.pickers)e.formResetCallback();this.requestUpdate()}get blocked(){return this.disabled||this.formDisabled}willUpdate(e){e.has("start")&&!Le(this.start)&&(this.start=""),e.has("end")&&!Le(this.end)&&(this.end="")}firstUpdated(){Promise.all([...this.pickers].map(e=>e.updateComplete)).then(()=>this.syncValidity())}updated(){const e=new FormData;this.startName&&e.append(this.startName,this.start),this.endName&&e.append(this.endName,this.end),this.internals.setFormValue(e),this.syncValidity()}syncValidity(){const[e]=this.pickers;if(!e)return;const t=[...this.pickers].find(o=>!o.checkValidity());this.end!==""&&this.end<this.start?this.internals.setValidity({customError:!0},"종료일이 시작일보다 이릅니다.",e):t?this.internals.setValidity({customError:!0},t.value===""?"날짜를 입력하세요.":"고를 수 있는 기간을 벗어났습니다.",t):this.internals.setValidity({})}render(){const{start:e,min:t}=this,o=Le(t)&&t>e?t:e,r=s=>this.label?`${this.label} ${s}`:s,i=(s,a,h)=>c`
      <onn-date-picker
        part=${s}
        .value=${ye(a)}
        .min=${h}
        .max=${this.max}
        .size=${this.size}
        .label=${r(s==="start"?"시작일":"종료일")}
        .description=${this.description}
        ?disabled=${this.blocked}
        ?readonly=${this.readonly}
        ?required=${this.required}
        ?invalid=${this.invalid}
        @onn-change=${this.handleChange}
      ></onn-date-picker>
    `;return c`
      <div
        part="base"
        class=${g({group:!0,"is-blocked":this.blocked})}
        role="group"
        aria-label=${this.label||d}
        @input=${this.handleInput}
        @focusout=${this.handleFocusout}
        @keydown=${this.handleKeydown}
      >
        ${i("start",e,t)}
        <span part="separator" class="separator" aria-hidden="true">~</span>
        ${i("end",this.end,o)}
      </div>
    `}},Qe.formAssociated=!0,Qe.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Qe.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .group {
        display: flex;
        flex: 1 1 auto;
        align-items: center;
        gap: var(--onn-space-1);
        min-width: 0;
      }

      /* 두 칸이 자기 기본 너비에서 같은 만큼 늘고 준다 */
      onn-date-picker {
        flex: 1 1 auto;
        min-width: 0;
      }

      /* 글자색은 둘레를 따르지 않는다 (경고 상자 안에서도 같은 색이다) */
      .separator {
        color: var(--onn-color-fg);
      }
      .group.is-blocked .separator {
        color: var(--onn-color-disabled-fg);
      }
    `],Qe);J([l()],U.prototype,"start",void 0);J([l()],U.prototype,"end",void 0);J([l({attribute:"start-name"})],U.prototype,"startName",void 0);J([l({attribute:"end-name"})],U.prototype,"endName",void 0);J([l()],U.prototype,"min",void 0);J([l()],U.prototype,"max",void 0);J([l({type:Boolean,reflect:!0})],U.prototype,"disabled",void 0);J([l({type:Boolean,reflect:!0})],U.prototype,"readonly",void 0);J([l({type:Boolean,reflect:!0})],U.prototype,"required",void 0);J([l()],U.prototype,"size",void 0);J([l({type:Boolean,reflect:!0})],U.prototype,"invalid",void 0);J([l()],U.prototype,"label",void 0);J([l()],U.prototype,"description",void 0);J([b()],U.prototype,"formDisabled",void 0);J([ur("onn-date-picker")],U.prototype,"pickers",void 0);U=J([y("onn-date-range")],U);const en={top:"bottom",bottom:"top",left:"right",right:"left"},tn=(n,e,t,o,r)=>{const i=o==="top"||o==="bottom",[s,a,h,u]=i?[n.top,n.height,e.height,t.height]:[n.left,n.width,e.width,t.width],p=s,f=u-(s+a),E=o==="top"||o==="left",[R,V]=E?[p,f]:[f,p],N=R<h&&V>R,Ce=E!==N?s-h:s+a,[k,x,_,Q]=i?[n.left,n.width,e.width,t.width]:[n.top,n.height,e.height,t.height],_e=r==="start"?k:r==="end"?k+x-_:k+(x-_)/2,Oe=Math.max(0,Math.min(_e,Q-_));return{left:i?Oe:Ce,top:i?Ce:Oe,side:N?en[o]:o}},rr=(n,e,t,o)=>{const r=tn(e.getBoundingClientRect(),n.getBoundingClientRect(),{width:document.documentElement.clientWidth,height:document.documentElement.clientHeight},t,o);n.style.left=`${r.left}px`,n.style.top=`${r.top}px`},Ki=(n,e,t)=>{n&&("popup"in n&&"expanded"in n?(n.popup=e,n.expanded=t):(n.setAttribute("aria-haspopup",e),n.setAttribute("aria-expanded",String(t))))};class oo{constructor(e,t){this.host=e,this.parts=t,this.shown=!1,this.sizes=new ResizeObserver(()=>this.move()),this.move=()=>{const o=this.parts.anchor();o&&rr(this.parts.layer(),o,this.parts.side(),this.parts.align())},this.handlePointerdown=o=>{o.composedPath().includes(this.host)||this.parts.dismiss()}}show(){const e=this.parts.anchor();if(!e)return!1;const t=this.parts.layer();return t.showPopover(),this.shown=!0,this.move(),this.sizes.observe(t),this.sizes.observe(e),document.addEventListener("pointerdown",this.handlePointerdown,!0),window.addEventListener("scroll",this.move,!0),window.addEventListener("resize",this.move),!0}hide(){this.shown&&(this.shown=!1,this.parts.layer().hidePopover(),this.sizes.disconnect(),document.removeEventListener("pointerdown",this.handlePointerdown,!0),window.removeEventListener("scroll",this.move,!0),window.removeEventListener("resize",this.move))}}var Rt=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const on=["top","bottom","left","right"],rn=()=>{var e;let n=document.activeElement;for(;(e=n==null?void 0:n.shadowRoot)!=null&&e.activeElement;)n=n.shadowRoot.activeElement;return(n==null?void 0:n.matches(":focus-visible"))??!1};var ei;let st=(ei=class extends v{constructor(){super(),this.content="",this.placement="top",this.delay=500,this.disabled=!1,this.visible=!1,this.hovered=!1,this.hide=()=>{clearTimeout(this.timer),this.visible&&(this.visible=!1,this.layer.hidePopover(),document.removeEventListener("keydown",this.handleKeydown,!0),window.removeEventListener("scroll",this.hide,!0),window.removeEventListener("resize",this.hide))},this.handleOver=()=>{this.hovered||(this.hovered=!0,this.timer=setTimeout(()=>this.show(),this.delay))},this.handleOut=e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||(this.hovered=!1,this.hide())},this.handleDown=e=>{e.composedPath().includes(this.layer)||this.hide()},this.handleFocusin=()=>{rn()&&this.show()},this.handleKeydown=e=>{e.key==="Escape"&&this.hide()},this.handleSlotchange=()=>{this.describe()},this.addEventListener("pointerover",this.handleOver),this.addEventListener("pointerout",this.handleOut),this.addEventListener("pointerdown",this.handleDown),this.addEventListener("focusin",this.handleFocusin),this.addEventListener("focusout",this.hide)}disconnectedCallback(){super.disconnectedCallback(),this.hide(),this.hovered=!1}get usable(){return!this.disabled&&this.content.trim()!==""}get anchor(){var e;return(e=this.slotted)==null?void 0:e.assignedElements({flatten:!0})[0]}updated(e){this.usable||this.hide(),this.visible&&this.position(),(e.has("content")||e.has("disabled"))&&this.describe()}describe(){const{described:e}=this;e&&e.el.getAttribute("aria-description")===e.text&&e.el.removeAttribute("aria-description"),this.described=void 0;const t=this.anchor;!t||!this.usable||t.hasAttribute("aria-description")||(t.setAttribute("aria-description",this.content),this.described={el:t,text:this.content})}show(){this.visible||!this.usable||!this.anchor||(this.layer.showPopover(),this.visible=!0,this.position(),document.addEventListener("keydown",this.handleKeydown,!0),window.addEventListener("scroll",this.hide,!0),window.addEventListener("resize",this.hide))}position(){const e=this.anchor;if(!e)return;const t=on.includes(this.placement)?this.placement:"top";rr(this.layer,e,t,"center")}render(){return c`
      <slot @slotchange=${this.handleSlotchange}></slot>
      <div class="layer" popover="manual">
        <div part="base" class="bubble" role="tooltip">${this.content}</div>
      </div>
    `}},ei.styles=[w,m`
      /* 호스트는 자리를 차지하지 않는다 */
      :host {
        display: contents;
      }

      /*
       * 맨 위 층에 뜨는 칸 (브라우저의 popover: 화면에 고정되고 너비는 내용만큼이다).
       * 안쪽 여백이 기준 요소와의 거리다 — 마우스가 그 사이를 지나도 떠난 것이 아니다.
       */
      .layer {
        /* 너비는 놓인 자리와 상관없이 내용만큼이다 (오른쪽 끝에서 좁아져 줄바꿈되지 않게) */
        width: max-content;
        margin: 0;
        padding: var(--onn-space-1);
        border: 0;
        background: transparent;
      }

      .bubble {
        max-width: var(--onn-tooltip-max-width, 240px);
        padding: var(--onn-space-1) var(--onn-space-2);
        border-radius: var(--onn-radius);
        background: var(--onn-color-neutral);
        color: var(--onn-color-neutral-fg);
        overflow-wrap: anywhere;
      }
    `],ei);Rt([l()],st.prototype,"content",void 0);Rt([l()],st.prototype,"placement",void 0);Rt([l({type:Number})],st.prototype,"delay",void 0);Rt([l({type:Boolean,reflect:!0})],st.prototype,"disabled",void 0);Rt([O(".layer")],st.prototype,"layer",void 0);Rt([O("slot")],st.prototype,"slotted",void 0);st=Rt([y("onn-tooltip")],st);var Et=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const nn=["bottom","top","left","right"],sn=["start","center","end"];var ti;let at=(ti=class extends v{constructor(){super(),this.open=!1,this.placement="bottom",this.align="start",this.label="",this.floating=new oo(this,{layer:()=>this.layer,anchor:()=>this.trigger,side:()=>nn.includes(this.placement)?this.placement:"bottom",align:()=>sn.includes(this.align)?this.align:"start",dismiss:()=>this.change(!1)}),this.handleTriggerClick=()=>{this.change(!this.open)},this.handleSlotchange=()=>{Ki(this.trigger,"dialog",this.open)},this.handleKeydown=e=>{var t;e.key!=="Escape"||!this.open||(e.stopPropagation(),e.preventDefault(),this.change(!1),(t=this.trigger)==null||t.focus())},this.handleFocusout=e=>{e.relatedTarget instanceof Node&&!this.contains(e.relatedTarget)&&this.change(!1)},this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusout",this.handleFocusout)}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}get trigger(){var e;return(e=this.triggerSlot)==null?void 0:e.assignedElements({flatten:!0})[0]}updated(e){e.has("open")&&this.sync(),(e.has("placement")||e.has("align"))&&this.floating.move()}sync(){this.open?this.floating.show()||(this.open=!1):this.floating.hide(),Ki(this.trigger,"dialog",this.open)}change(e){this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent(e?"onn-open":"onn-close",{bubbles:!0,composed:!0})))}render(){return c`
      <slot name="trigger" @click=${this.handleTriggerClick} @slotchange=${this.handleSlotchange}></slot>
      <div class=${g({layer:!0,"is-beside":this.placement==="left"||this.placement==="right"})} popover="manual">
        <div part="base" class="panel" role="dialog" aria-label=${this.label||d}>
          <slot></slot>
        </div>
      </div>
    `}},ti.styles=[w,m`
      /* 호스트는 자리를 차지하지 않는다 */
      :host {
        display: contents;
      }

      /*
       * 맨 위 층에 뜨는 칸 (브라우저의 popover). 안쪽 여백이 여는 요소와의 거리다.
       * 여백은 뜨는 방향으로만 둔다: 맞추는 쪽 변은 상자와 여는 요소가 딱 맞아야 한다.
       */
      .layer {
        /* 너비는 놓인 자리와 상관없이 내용만큼이다 (오른쪽 끝에서 좁아져 줄바꿈되지 않게) */
        width: max-content;
        margin: 0;
        padding: var(--onn-space-1) 0;
        border: 0;
        background: transparent;
        overflow: visible;
      }
      .layer.is-beside {
        padding: 0 var(--onn-space-1);
      }

      .panel {
        max-width: calc(100vw - var(--onn-space-4));
        max-height: calc(100vh - var(--onn-space-4));
        padding: var(--onn-space-3);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        box-shadow: var(--onn-shadow-overlay);
        color: var(--onn-color-fg);
        overflow: auto;
      }
    `],ti);Et([l({type:Boolean,reflect:!0})],at.prototype,"open",void 0);Et([l()],at.prototype,"placement",void 0);Et([l()],at.prototype,"align",void 0);Et([l()],at.prototype,"label",void 0);Et([O(".layer")],at.prototype,"layer",void 0);Et([O('slot[name="trigger"]')],at.prototype,"triggerSlot",void 0);at=Et([y("onn-popover")],at);var ze=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i},ii;let Ae=(ii=class extends v{constructor(){super(),this.open=!1,this.options=[],this.placement="bottom",this.align="start",this.label="",this.childItems=[],this.fromEnd=!1,this.floating=new oo(this,{layer:()=>this.layer,anchor:()=>this.trigger,side:()=>this.placement==="top"?"top":"bottom",align:()=>this.align==="end"?"end":"start",dismiss:()=>{this.open=!1}}),this.readChildren=()=>{this.childItems=xt(this)},this.handleTriggerClick=()=>{this.open=!this.open},this.handleTriggerKeydown=e=>{e.key!=="ArrowDown"&&e.key!=="ArrowUp"||(e.preventDefault(),this.fromEnd=e.key==="ArrowUp",this.open=!0)},this.handleSlotchange=()=>{Ki(this.trigger,"menu",this.open)},this.handleMenuKeydown=e=>{var s;const t=this.buttons,o=t.indexOf(this.shadowRoot.activeElement),{key:r}=e;if(r==="Tab"){this.open=!1,(s=this.trigger)==null||s.focus();return}let i;if(r==="ArrowDown")i=t[(o+1)%t.length];else if(r==="ArrowUp")i=t.at(o<=0?-1:o-1);else if(r==="Home")i=t[0];else if(r==="End")i=t.at(-1);else if(r.length===1&&r!==" "&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const a=r.toLowerCase();i=t.map((u,p)=>t[(o+1+p)%t.length]).find(u=>u.textContent.trim().toLowerCase().startsWith(a))}else return;e.preventDefault(),i==null||i.focus()},this.handleKeydown=e=>{var t;e.key!=="Escape"||!this.open||(e.stopPropagation(),e.preventDefault(),this.open=!1,(t=this.trigger)==null||t.focus())},this.handleFocusout=e=>{e.relatedTarget instanceof Node&&!this.contains(e.relatedTarget)&&(this.open=!1)},this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusout",this.handleFocusout)}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect(),this.open=!1}get trigger(){var e;return(e=this.triggerSlot)==null?void 0:e.assignedElements({flatten:!0})[0]}get items(){return this.options.length>0?this.options:this.childItems}get buttons(){return[...this.renderRoot.querySelectorAll(".item:not(:disabled)")]}updated(e){e.has("open")&&this.sync(),(e.has("placement")||e.has("align"))&&this.floating.move()}sync(){var e;this.open?this.items.length===0||!this.floating.show()?this.open=!1:(e=this.buttons.at(this.fromEnd?-1:0))==null||e.focus():this.floating.hide(),this.fromEnd=!1,Ki(this.trigger,"menu",this.open)}render(){return c`
      <slot
        name="trigger"
        @click=${this.handleTriggerClick}
        @keydown=${this.handleTriggerKeydown}
        @slotchange=${this.handleSlotchange}
      ></slot>
      <div class="layer" popover="manual">
        <div
          part="base"
          class="menu"
          role="menu"
          tabindex="-1"
          aria-label=${this.label||d}
          @keydown=${this.handleMenuKeydown}
        >
          ${this.items.map(e=>c`
              <button
                part="item"
                class="item"
                type="button"
                role="menuitem"
                tabindex="-1"
                ?disabled=${e.disabled??!1}
                @click=${()=>this.select(e.value)}
              >
                ${e.label}
              </button>
            `)}
        </div>
      </div>
    `}select(e){var t;this.open=!1,(t=this.trigger)==null||t.focus(),this.dispatchEvent(new CustomEvent("onn-select",{detail:{value:e},bubbles:!0,composed:!0}))}},ii.styles=[w,m`
      /* 호스트는 자리를 차지하지 않는다 */
      :host {
        display: contents;
      }

      /* 맨 위 층에 뜨는 칸 (브라우저의 popover). 위아래 여백이 여는 요소와의 거리다 */
      .layer {
        margin: 0;
        padding: var(--onn-space-1) 0;
        border: 0;
        background: transparent;
        overflow: visible;
      }

      .menu {
        display: flex;
        flex-direction: column;
        min-width: var(--onn-dropdown-menu-min-width, 96px);
        max-width: calc(100vw - var(--onn-space-4));
        max-height: calc(100vh - var(--onn-space-4));
        padding: var(--onn-space-1) 0;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        box-shadow: var(--onn-shadow-overlay);
        color: var(--onn-color-fg);
        overflow-y: auto;
      }
      .menu:focus {
        outline: none;
      }

      .item {
        flex: none;
        height: var(--onn-control-height-sm);
        padding: 0 var(--onn-space-2);
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        /* 화면보다 긴 글자는 말줄임표로 자른다 */
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        cursor: pointer;
      }
      .item:hover,
      .item:focus {
        background: var(--onn-color-surface-hover);
      }
      .item:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }
      .item:disabled {
        background: transparent;
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
    `],ii);ze([l({type:Boolean,reflect:!0})],Ae.prototype,"open",void 0);ze([l({attribute:!1})],Ae.prototype,"options",void 0);ze([l()],Ae.prototype,"placement",void 0);ze([l()],Ae.prototype,"align",void 0);ze([l()],Ae.prototype,"label",void 0);ze([b()],Ae.prototype,"childItems",void 0);ze([O(".layer")],Ae.prototype,"layer",void 0);ze([O('slot[name="trigger"]')],Ae.prototype,"triggerSlot",void 0);Ae=ze([y("onn-dropdown-menu")],Ae);var $e=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const To=8;var oi;let he=(oi=class extends v{constructor(){super(...arguments),this.orientation="horizontal",this.fixed="start",this.size=240,this.min=80,this.collapsed=!1,this.noCollapse=!1,this.label="크기 조절",this.gutter=!1,this.room=0,this.dragging=!1,this.sizes=new ResizeObserver(()=>{this.room=this.measure()}),this.handlePointerdown=e=>{e.button!==0||this.collapsed||(e.preventDefault(),this.drag={pointer:this.along(e),shown:this.clamp(this.wanted,this.measure()),size:this.size},this.dragging=!0,window.addEventListener("pointermove",this.handlePointermove),window.addEventListener("pointerup",this.handlePointerup),window.addEventListener("pointercancel",this.handlePointerup))},this.handlePointermove=e=>{const{pointer:t,shown:o,size:r}=this.drag,i=this.along(e)-t,s=this.clamp(o+(this.endFixed?-i:i),this.measure());this.size=s===o?r:s},this.handlePointerup=()=>{const e=this.drag.size;this.endDrag(),this.size!==e&&this.emitResize()},this.handleKeydown=e=>{const{key:t}=e;if(t==="Enter"){this.toggle();return}if(this.collapsed)return;const o=this.measure(),r=this.clamp(this.wanted,o),[i,s]=this.vertical?["ArrowUp","ArrowDown"]:["ArrowLeft","ArrowRight"];let a;if(t===i||t===s){const h=t===s?To:-To;a=r+(this.endFixed?-h:h)}else if(t==="Home")a=0;else if(t==="End")a=o;else return;e.preventDefault(),a=this.clamp(a,o),a!==r&&(this.size=a,this.emitResize())},this.toggle=()=>{this.noCollapse||(this.collapsed=!this.collapsed,this.dispatchEvent(new CustomEvent("onn-toggle",{detail:{collapsed:this.collapsed},bubbles:!0,composed:!0})))}}connectedCallback(){super.connectedCallback(),this.sizes.observe(this),this.hasUpdated&&this.sizes.observe(this.divider)}firstUpdated(){this.sizes.observe(this.divider)}disconnectedCallback(){super.disconnectedCallback(),this.sizes.disconnect(),this.endDrag()}get vertical(){return this.orientation==="vertical"}get endFixed(){return this.fixed==="end"}get lower(){return this.min>0?this.min:0}get lowerOther(){return this.minOther==null?this.lower:this.minOther>0?this.minOther:0}get wanted(){return Number.isFinite(this.size)?this.size:240}measure(){const e=t=>{const o=t.getBoundingClientRect();return this.vertical?o.height:o.width};return e(this)-e(this.divider)}upper(e){return Math.max(this.lower,e-this.lowerOther)}clamp(e,t){return Math.round(Math.max(this.lower,Math.min(e,this.upper(t))))}render(){const e=this.endFixed,t=At({"--_size":`${this.wanted}px`,"--_min":`${this.lower}px`,"--_min-other":`${this.lowerOther}px`}),o=r=>g({pane:!0,"is-fixed":r,"is-rest":!r,"is-collapsed":r&&this.collapsed});return c`
      <div class=${g({base:!0,"is-end":e,"is-dragging":this.dragging})}>
        <div part="start" class=${o(!e)} style=${e?d:t}><slot name="start"></slot></div>
        <div
          part="divider"
          class="divider"
          role="separator"
          tabindex="0"
          aria-label=${this.label}
          aria-orientation=${this.vertical?"horizontal":"vertical"}
          aria-valuenow=${this.collapsed?0:this.clamp(this.wanted,this.room)}
          aria-valuemin=${this.lower}
          aria-valuemax=${Math.round(this.upper(this.room))}
          @pointerdown=${this.handlePointerdown}
          @dblclick=${this.toggle}
          @keydown=${this.handleKeydown}
        ></div>
        <div part="end" class=${o(e)} style=${e?t:d}><slot name="end"></slot></div>
      </div>
    `}along(e){return this.vertical?e.clientY:e.clientX}endDrag(){this.drag=void 0,this.dragging=!1,window.removeEventListener("pointermove",this.handlePointermove),window.removeEventListener("pointerup",this.handlePointerup),window.removeEventListener("pointercancel",this.handlePointerup)}emitResize(){this.dispatchEvent(new CustomEvent("onn-resize",{detail:{size:this.size},bubbles:!0,composed:!0}))}},oi.styles=[w,m`
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }

      .base {
        display: flex;
        width: 100%;
        height: 100%;
        /* 칸 사이의 너비: 선이면 1px, 띄우면 간격 */
        --_gap: 1px;
      }
      :host([gutter]) .base {
        --_gap: var(--onn-split-pane-gap, var(--onn-space-2));
      }
      :host([orientation='vertical']) .base {
        flex-direction: column;
      }

      /* 칸 하나. 넣은 것이 칸의 너비와 높이에 맞게 늘어나고, 내용이 커도 칸 밖으로 넘치지 않는다 */
      .pane {
        display: grid;
        grid-template: minmax(0, 1fr) / minmax(0, 1fr);
        overflow: hidden;
      }
      .pane.is-rest {
        flex: 1 1 0;
      }
      /* 보이는 크기: min 과 "호스트 − 칸 사이 − 나머지 칸의 최소" 사이. 어긋나면 min 이 이긴다 */
      .pane.is-fixed {
        width: clamp(var(--_min), var(--_size), calc(100% - var(--_min-other) - var(--_gap)));
      }
      :host([orientation='vertical']) .pane.is-fixed {
        width: auto;
        height: clamp(var(--_min), var(--_size), calc(100% - var(--_min-other) - var(--_gap)));
      }
      .pane.is-collapsed {
        display: none;
      }

      .divider {
        position: relative;
        z-index: 1;
        width: var(--_gap);
        background: var(--onn-color-border-control);
        cursor: col-resize;
        touch-action: none;
      }
      :host([orientation='vertical']) .divider {
        width: auto;
        height: var(--_gap);
        cursor: row-resize;
      }
      /* 잡을 수 있는 자리: 선의 양옆으로 더 넓다. 자리를 차지하지 않는다 */
      .divider::before {
        content: '';
        position: absolute;
        inset: 0 calc(var(--onn-space-1) * -1);
      }
      :host([orientation='vertical']) .divider::before {
        inset: calc(var(--onn-space-1) * -1) 0;
      }
      .divider:hover,
      .is-dragging .divider {
        background: var(--onn-color-primary);
        box-shadow: 0 0 0 1px var(--onn-color-primary);
      }
      .divider:focus-visible {
        outline: 2px solid var(--onn-color-ring);
      }

      /* 띄우기: 선 대신 빈 자리. 빈 자리 전체를 잡을 수 있고 가운데에 손잡이 표시가 있다 */
      /* (마우스 올림 · 끄는 중의 선 색보다 이 규칙이 세다) */
      :host([gutter]) .divider {
        background: none;
        box-shadow: none;
      }
      :host([gutter]) .divider::before {
        inset: 0;
      }
      :host([gutter]) .divider::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 2px;
        height: var(--onn-space-6);
        background: var(--onn-color-border-control);
        translate: -50% -50%;
      }
      :host([gutter][orientation='vertical']) .divider::after {
        width: var(--onn-space-6);
        height: 2px;
      }
      /* 마우스 올림 · 끄는 중: 손잡이 대신 끝에서 끝까지 3px 선 */
      :host([gutter]) .divider:hover::after,
      :host([gutter]) .is-dragging .divider::after {
        width: 3px;
        height: 100%;
        background: var(--onn-color-primary);
      }
      :host([gutter][orientation='vertical']) .divider:hover::after,
      :host([gutter][orientation='vertical']) .is-dragging .divider::after {
        width: 100%;
        height: 3px;
      }

      /* 띄운 채 접힘: 빈 자리가 없어진다. 선은 자리를 차지하지 않고 접힌 쪽 가장자리에 겹쳐 남는다 (4px 만 눌린다) */
      :host([gutter][collapsed]) .divider {
        margin-right: calc(var(--_gap) * -1);
        pointer-events: none;
      }
      :host([gutter][collapsed]) .is-end .divider {
        margin-right: 0;
        margin-left: calc(var(--_gap) * -1);
      }
      :host([gutter][collapsed][orientation='vertical']) .divider {
        margin: 0 0 calc(var(--_gap) * -1);
      }
      :host([gutter][collapsed][orientation='vertical']) .is-end .divider {
        margin: calc(var(--_gap) * -1) 0 0;
      }
      :host([gutter][collapsed]) .divider::before {
        inset: 0 auto 0 0;
        width: var(--onn-space-1);
        pointer-events: auto;
      }
      :host([gutter][collapsed]) .is-end .divider::before {
        inset: 0 0 0 auto;
      }
      :host([gutter][collapsed][orientation='vertical']) .divider::before {
        inset: 0 0 auto;
        width: auto;
        height: var(--onn-space-1);
      }
      :host([gutter][collapsed][orientation='vertical']) .is-end .divider::before {
        inset: auto 0 0;
      }
      :host([gutter][collapsed]) .divider::after {
        content: none;
      }

      /* 끄는 동안: 포인터가 선을 벗어나도 커서가 그대로이고, 칸의 내용이 포인터를 가로채지 않는다 */
      .base.is-dragging {
        cursor: col-resize;
      }
      :host([orientation='vertical']) .base.is-dragging {
        cursor: row-resize;
      }
      .is-dragging .pane {
        pointer-events: none;
      }
    `],oi);$e([l({reflect:!0})],he.prototype,"orientation",void 0);$e([l()],he.prototype,"fixed",void 0);$e([l({type:Number,reflect:!0})],he.prototype,"size",void 0);$e([l({type:Number})],he.prototype,"min",void 0);$e([l({type:Number,attribute:"min-other"})],he.prototype,"minOther",void 0);$e([l({type:Boolean,reflect:!0})],he.prototype,"collapsed",void 0);$e([l({type:Boolean,attribute:"no-collapse"})],he.prototype,"noCollapse",void 0);$e([l()],he.prototype,"label",void 0);$e([l({type:Boolean,reflect:!0})],he.prototype,"gutter",void 0);$e([b()],he.prototype,"room",void 0);$e([b()],he.prototype,"dragging",void 0);$e([O(".divider")],he.prototype,"divider",void 0);he=$e([y("onn-split-pane")],he);var ro=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const an=[{value:"light",label:"밝게"},{value:"dark",label:"어둡게"}];var ri;let ji=(ri=class extends v{constructor(){super(...arguments),this.storageKey="",this.label="화면 밝기",this.current="light",this.observer=new MutationObserver(()=>this.read()),this.handleChange=e=>{e.stopPropagation();const t=e.detail.value==="dark"?"dark":"light";document.documentElement.dataset.mode=t,this.current=t,this.save(t),this.dispatchEvent(new CustomEvent("onn-change",{detail:{mode:t},bubbles:!0,composed:!0}))}}get mode(){return this.current}connectedCallback(){super.connectedCallback();const e=document.documentElement,t=this.load();t&&(e.dataset.mode=t),this.read(),this.observer.observe(e,{attributes:!0,attributeFilter:["data-mode"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}read(){this.current=document.documentElement.dataset.mode==="dark"?"dark":"light"}load(){if(this.storageKey)try{const e=localStorage.getItem(this.storageKey);return e==="light"||e==="dark"?e:void 0}catch{return}}save(e){if(this.storageKey)try{localStorage.setItem(this.storageKey,e)}catch{}}render(){return c`
      <onn-radio-group
        variant="segmented"
        label=${this.label}
        .options=${an}
        .value=${this.current}
        @onn-change=${this.handleChange}
      ></onn-radio-group>
    `}},ri.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
    `],ri);ro([l({attribute:"storage-key"})],ji.prototype,"storageKey",void 0);ro([l()],ji.prototype,"label",void 0);ro([b()],ji.prototype,"current",void 0);ji=ro([y("onn-theme-switcher")],ji);var z=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const ln=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`,xi=n=>n.trim().toLowerCase();var Ye;let B=(Ye=class extends v{constructor(){super(),this.value="",this.name="",this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.invalid=!1,this.label="",this.description="",this.options=[],this.noClear=!1,this.childItems=[],this.formDisabled=!1,this.text="",this.typed=!1,this.open=!1,this.active=-1,this.justComposed=!1,this.composing=!1,this.floating=new oo(this,{layer:()=>this.layer,anchor:()=>this.wrap,side:()=>"bottom",align:()=>"start",dismiss:()=>this.hideList()}),this.readChildren=()=>{this.childItems=xt(this)},this.keepFocus=e=>{e.preventDefault()},this.handleInput=()=>{this.text=this.inner.value,this.typed=!0,this.open=!0,this.active=-1,xi(this.text)!==""&&(this.active=this.step(1))},this.handleCompositionStart=()=>{this.composing=!0},this.handleCompositionEnd=()=>{this.composing=!1,this.justComposed=!0,this.inner.value!==this.text&&this.handleInput()},this.endComposing=()=>{this.justComposed=!1},this.handleClick=()=>{this.endComposing(),this.open||this.show()},this.handleChevronClick=()=>{this.open?this.close():this.show()},this.handleKeydown=e=>{if(this.locked)return;const{key:t}=e;if(this.composing||e.isComposing||e.keyCode===229||t==="Enter"&&this.justComposed){t==="Escape"&&this.open&&e.stopPropagation();return}if(t==="ArrowDown"||t==="ArrowUp"){e.preventDefault();const r=t==="ArrowDown"?1:-1;if(this.open)this.active=this.step(r);else{this.show();const i=this.items.findIndex(s=>s.value===this.value&&!s.disabled);this.active=i>=0?i:this.step(r)}}else if(t==="Enter"){if(!this.open)return;e.preventDefault();const r=this.visible[this.active];r?this.choose(r):xi(this.text)===""&&this.empty()}else if(t==="Escape"){if(!this.open)return;e.stopPropagation(),e.preventDefault(),this.close()}},this.handleBlur=()=>{if(this.endComposing(),!this.typed){this.close();return}const e=xi(this.text),t=this.items.find(o=>!o.disabled&&xi(o.label)===e);e===""?this.empty():t?this.commit(t.value):this.close()},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect(),this.close()}get form(){return this.internals.form}focus(e){var t;(t=this.inner)==null||t.focus(e)}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e}formResetCallback(){this.value=this.getAttribute("value")??"",this.close()}get blocked(){return this.disabled||this.formDisabled}get locked(){return this.blocked||this.readonly}get items(){return this.options.length>0?this.options:this.childItems}get selectedLabel(){var e;return((e=this.items.find(t=>t.value===this.value))==null?void 0:e.label)??""}get visible(){const e=xi(this.text);return!this.typed||e===""?this.items:this.items.filter(t=>t.label.toLowerCase().includes(e))}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}willUpdate(){this.locked&&this.hideList(),this.typed||(this.text=this.selectedLabel),this.active>=this.visible.length&&(this.active=-1)}updated(e){var t;e.has("open")&&(this.open?(this.layer.style.minWidth=`${this.wrap.offsetWidth}px`,this.floating.show()):this.floating.hide()),this.open&&e.has("active")&&((t=this.renderRoot.querySelector(".is-active"))==null||t.scrollIntoView({block:"nearest"})),this.internals.setFormValue(this.value),this.required&&this.value===""?this.internals.setValidity({valueMissing:!0},"필수 선택 항목입니다.",this.inner):this.internals.setValidity({})}render(){const e=this.visible,t=this.accessibleName;return c`
      <div class="wrap">
        <input
          part="base"
          class=${g({"is-readonly":this.readonly,"is-invalid":this.invalid})}
          type="text"
          role="combobox"
          autocomplete="off"
          spellcheck="false"
          .value=${this.text}
          placeholder=${this.placeholder||d}
          ?disabled=${this.blocked}
          ?readonly=${this.readonly}
          aria-label=${le(t)}
          aria-autocomplete="list"
          aria-expanded=${String(this.open)}
          aria-controls="listbox"
          aria-activedescendant=${this.open&&this.active>=0?`option-${this.active}`:d}
          aria-invalid=${this.invalid?"true":d}
          aria-required=${this.required?"true":d}
          aria-readonly=${this.readonly?"true":d}
          aria-describedby=${this.description?"description":d}
          @input=${this.handleInput}
          @keydown=${this.handleKeydown}
          @keyup=${this.endComposing}
          @compositionstart=${this.handleCompositionStart}
          @compositionend=${this.handleCompositionEnd}
          @click=${this.handleClick}
          @blur=${this.handleBlur}
        />
        <span
          class="chevron"
          aria-hidden="true"
          @click=${this.handleChevronClick}
          >${ln}</span
        >
      </div>
      <div class="layer" popover="manual" @mousedown=${this.keepFocus}>
        <div
          part="listbox"
          id="listbox"
          class=${g({list:!0,"is-empty":e.length===0})}
          role="listbox"
          aria-label=${le(t)}
        >
          ${e.map((o,r)=>c`
              <div
                part="option"
                id="option-${r}"
                class=${g({option:!0,"is-active":r===this.active,"is-selected":o.value===this.value})}
                role="option"
                aria-selected=${String(o.value===this.value)}
                aria-disabled=${o.disabled?"true":d}
                @click=${()=>this.choose(o)}
                @mousemove=${()=>this.point(r)}
              >
                ${o.label}
              </div>
            `)}
        </div>
        ${e.length===0?c`<div class="list"><div class="none">맞는 항목이 없습니다</div></div>`:d}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}show(){this.typed=!1,this.open=!0}hideList(){this.open=!1,this.composing=!1}close(){this.hideList(),this.typed=!1,this.active=-1}commit(e){const t=e!==this.value;this.value=e,this.close(),t&&this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:e},bubbles:!0,composed:!0}))}empty(){this.noClear?this.close():this.commit("")}choose(e){e.disabled||this.commit(e.value)}point(e){this.visible[e].disabled||(this.active=e)}step(e){const t=this.visible.flatMap((r,i)=>r.disabled?[]:[i]),o=t.indexOf(this.active);return o<0?t.at(e>0?0:-1)??-1:t[(o+e+t.length)%t.length]}},Ye.formAssociated=!0,Ye.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Ye.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-combobox-width, 160px);
        vertical-align: middle;
      }

      .wrap {
        position: relative;
      }

      input {
        display: block;
        width: 100%;
        height: var(--onn-control-height-sm);
        /* 오른쪽은 화살표 자리 */
        padding: 0 1.375rem 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
        text-overflow: ellipsis;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) input {
        height: var(--onn-control-height-md);
      }
      input::placeholder {
        color: var(--onn-color-muted-fg);
        opacity: 1;
      }
      input:focus {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      .chevron {
        position: absolute;
        top: 0;
        right: 0;
        display: inline-flex;
        align-items: center;
        height: 100%;
        padding: 0 0.3125rem;
        color: var(--onn-color-muted-fg);
        cursor: pointer;
      }
      .chevron svg {
        width: 0.875rem;
        height: 0.875rem;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      input.is-readonly {
        background: var(--onn-color-surface-header);
      }
      input.is-readonly + .chevron {
        display: none;
      }
      input.is-invalid {
        border-color: var(--onn-color-danger);
      }
      input:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
      input:disabled + .chevron {
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }

      /* 맨 위 층에 뜨는 칸 (브라우저의 popover). 위아래 여백이 글자 칸과의 거리다 */
      .layer {
        margin: 0;
        padding: var(--onn-space-1) 0;
        border: 0;
        background: transparent;
        overflow: visible;
      }

      .list {
        max-width: calc(100vw - var(--onn-space-4));
        max-height: 200px;
        padding: var(--onn-space-1) 0;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        box-shadow: var(--onn-shadow-overlay);
        color: var(--onn-color-fg);
        overflow-y: auto;
      }
      .list.is-empty {
        display: none;
      }

      .option,
      .none {
        height: var(--onn-control-height-sm);
        padding: 0 var(--onn-space-2);
        line-height: var(--onn-control-height-sm);
        white-space: nowrap;
      }
      .option {
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
      }
      .option.is-active {
        background: var(--onn-color-surface-hover);
      }
      .option.is-selected {
        color: var(--onn-color-primary);
        font-weight: 600;
      }
      .option[aria-disabled='true'] {
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
      .none {
        color: var(--onn-color-muted-fg);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Ye);z([l()],B.prototype,"value",void 0);z([l({reflect:!0})],B.prototype,"name",void 0);z([l()],B.prototype,"placeholder",void 0);z([l({type:Boolean,reflect:!0})],B.prototype,"disabled",void 0);z([l({type:Boolean,reflect:!0})],B.prototype,"readonly",void 0);z([l({type:Boolean,reflect:!0})],B.prototype,"required",void 0);z([l({reflect:!0})],B.prototype,"size",void 0);z([l({type:Boolean,reflect:!0})],B.prototype,"invalid",void 0);z([l()],B.prototype,"label",void 0);z([l()],B.prototype,"description",void 0);z([l({attribute:!1})],B.prototype,"options",void 0);z([l({type:Boolean,reflect:!0,attribute:"no-clear"})],B.prototype,"noClear",void 0);z([b()],B.prototype,"childItems",void 0);z([b()],B.prototype,"formDisabled",void 0);z([b()],B.prototype,"text",void 0);z([b()],B.prototype,"typed",void 0);z([b()],B.prototype,"open",void 0);z([b()],B.prototype,"active",void 0);z([O("input")],B.prototype,"inner",void 0);z([O(".wrap")],B.prototype,"wrap",void 0);z([O(".layer")],B.prototype,"layer",void 0);B=z([y("onn-combobox")],B);var W=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const dn=C`<svg class="clip" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,cn=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>`,Hi=1024,yo=Hi*Hi,hn=n=>n<Hi?`${n} B`:n<yo?`${Math.round(n/Hi)} KB`:`${(n/yo).toFixed(1)} MB`,pn=(n,e)=>{const t=e.split(",").map(i=>i.trim().toLowerCase()).filter(Boolean);if(t.length===0)return!0;const o=n.name.toLowerCase(),r=n.type.toLowerCase();return t.some(i=>i.startsWith(".")?o.endsWith(i):i.endsWith("/*")?r.startsWith(i.slice(0,-1)):r===i)};var Ge;let q=(Ge=class extends v{constructor(){super(),this.files=[],this.name="",this.accept="",this.multiple=!1,this.maxSize=0,this.maxFiles=0,this.disabled=!1,this.required=!1,this.invalid=!1,this.label="",this.description="",this.formDisabled=!1,this.dragging=!1,this.handlePick=()=>{this.native.click()},this.handleNativeChange=()=>{const e=[...this.native.files??[]];this.native.value="",this.add(e)},this.handleDragOver=e=>{var t;this.blocked||!((t=e.dataTransfer)!=null&&t.types.includes("Files"))||(e.preventDefault(),this.dragging=!0)},this.handleDragLeave=e=>{const t=e.relatedTarget;(!t||!this.base.contains(t))&&(this.dragging=!1)},this.handleDrop=e=>{var t;this.blocked||(e.preventDefault(),this.dragging=!1,this.add([...((t=e.dataTransfer)==null?void 0:t.files)??[]]))},this.internals=this.attachInternals()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.files=[]}get blocked(){return this.disabled||this.formDisabled}get list(){return Array.isArray(this.files)?this.files:[]}updated(){const e=this.list,t=new FormData;if(this.name)for(const o of e)t.append(this.name,o);this.internals.setFormValue(t),this.required&&e.length===0?this.internals.setValidity({valueMissing:!0},"필수 첨부 항목입니다.",this.pick):this.internals.setValidity({})}render(){const e=this.list,t=this.blocked,o=e.length===0?"선택된 파일 없음":e.length===1?e[0].name:`파일 ${e.length}개`,r=[this.required?"필수":"",this.description].filter(Boolean).join(" ");return c`
      <div
        part="base"
        class=${g({base:!0,"is-dragging":this.dragging})}
        role="group"
        aria-label=${this.label||d}
        aria-describedby=${r?"description":d}
        aria-disabled=${t?"true":d}
        @dragover=${this.handleDragOver}
        @dragleave=${this.handleDragLeave}
        @drop=${this.handleDrop}
      >
        <div class="row">
          <div
            part="summary"
            class=${g({summary:!0,"is-empty":e.length===0,"is-invalid":this.invalid,"is-disabled":t})}
            role="status"
          >
            ${o}
          </div>
          <onn-button variant="line-basic" ?disabled=${t} @click=${this.handlePick}>파일선택</onn-button>
          <input
            type="file"
            hidden
            tabindex="-1"
            accept=${this.accept||d}
            ?multiple=${this.multiple}
            @change=${this.handleNativeChange}
          />
        </div>
        ${e.length>0?c`
              <ul part="list" class="list" aria-label="첨부 파일">
                ${e.map((i,s)=>c`
                    <li part="item" class="item">
                      ${dn}
                      <span class="name">${i.name}</span>
                      <span class="size">(${hn(i.size)})</span>
                      ${t?d:c`<button
                            part="remove"
                            class="remove"
                            type="button"
                            aria-label="${i.name} 제거"
                            @click=${()=>this.discard(s)}
                          >
                            ${cn}
                          </button>`}
                    </li>
                  `)}
              </ul>
            `:d}
      </div>
      ${r?c`<span id="description" class="description">${r}</span>`:d}
    `}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}add(e){const t=this.maxSize>0?this.maxSize*yo:1/0,o=this.multiple?this.maxFiles>0?this.maxFiles:1/0:1,r=this.multiple?[...this.list]:[],i=r.length,s=[];for(const a of e)pn(a,this.accept)?a.size>t?s.push({file:a,reason:"size"}):r.length>=o?s.push({file:a,reason:"count"}):r.push(a):s.push({file:a,reason:"type"});r.length>i&&(this.files=r,this.emit("onn-change",{files:r})),s.length>0&&this.emit("onn-reject",{rejected:s})}async discard(e){const t=this.list.filter((r,i)=>i!==e);this.files=t,this.emit("onn-change",{files:t}),await this.updateComplete;const o=[...this.renderRoot.querySelectorAll(".remove")];(o[e]??o.at(-1)??this.pick).focus()}},Ge.formAssociated=!0,Ge.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Ge.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        flex-direction: column;
        gap: var(--onn-space-1);
        border-radius: var(--onn-radius);
      }
      .base.is-dragging {
        outline: 2px dashed var(--onn-color-primary);
        outline-offset: 2px;
      }

      .row {
        display: flex;
        gap: var(--onn-space-1);
      }

      .summary {
        flex: 1;
        height: var(--onn-control-height-sm);
        padding: 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface-header);
        color: var(--onn-color-fg);
        /* 테두리를 뺀 높이 */
        line-height: calc(var(--onn-control-height-sm) - 2px);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      /* 뒤에 올수록 우선한다: 비어 있음 → 오류 → 비활성 */
      .summary.is-empty {
        color: var(--onn-color-muted-fg);
      }
      .summary.is-invalid {
        border-color: var(--onn-color-danger);
      }
      .summary.is-disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }

      .list {
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .item {
        display: flex;
        align-items: center;
        gap: var(--onn-space-1);
        height: var(--onn-control-height-sm);
      }
      .clip {
        flex: none;
        width: 0.75rem;
        height: 0.75rem;
        color: var(--onn-color-muted-fg);
      }
      .name {
        color: var(--onn-color-fg);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .size {
        flex: none;
        color: var(--onn-color-muted-fg);
      }

      .remove {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 1rem;
        height: 1rem;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--onn-color-muted-fg);
        cursor: pointer;
      }
      .remove:hover {
        background: var(--onn-color-surface-hover);
        color: var(--onn-color-fg);
      }
      .remove:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 1px;
      }
      .remove svg {
        width: 0.75rem;
        height: 0.75rem;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Ge);W([l({attribute:!1})],q.prototype,"files",void 0);W([l({reflect:!0})],q.prototype,"name",void 0);W([l()],q.prototype,"accept",void 0);W([l({type:Boolean,reflect:!0})],q.prototype,"multiple",void 0);W([l({type:Number,attribute:"max-size"})],q.prototype,"maxSize",void 0);W([l({type:Number,attribute:"max-files"})],q.prototype,"maxFiles",void 0);W([l({type:Boolean,reflect:!0})],q.prototype,"disabled",void 0);W([l({type:Boolean,reflect:!0})],q.prototype,"required",void 0);W([l({type:Boolean,reflect:!0})],q.prototype,"invalid",void 0);W([l()],q.prototype,"label",void 0);W([l()],q.prototype,"description",void 0);W([b()],q.prototype,"formDisabled",void 0);W([b()],q.prototype,"dragging",void 0);W([O(".base")],q.prototype,"base",void 0);W([O("input")],q.prototype,"native",void 0);W([O("onn-button")],q.prototype,"pick",void 0);q=W([y("onn-file-upload")],q);var ge=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};let Me;const un=(n,e,t,o)=>(Me||(Me=document.createElement("input"),Me.type="range"),Me.min=String(e),Me.max=String(t),Me.step=String(o),Me.value=String(n),Me.valueAsNumber);var Xe;let ne=(Xe=class extends v{constructor(){super(),this.min=0,this.max=100,this.step=1,this.disabled=!1,this.readonly=!1,this.name="",this.label="",this.invalid=!1,this.description="",this.given=NaN,this.formDisabled=!1,this.handleInput=e=>{if(this.readonly||this.blocked){e.stopImmediatePropagation(),this.inner.value=String(this.value);return}this.pendingFrom??(this.pendingFrom=this.value),this.value=this.inner.valueAsNumber},this.handleChange=()=>{const e=this.pendingFrom;this.pendingFrom=void 0,!(e===void 0||e===this.value)&&this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0}))},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}get value(){return un(Number.isFinite(this.given)?this.given:this.min,this.min,this.max,this.step)}set value(e){this.given=Number(e??NaN)}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=Number(this.getAttribute("value")??NaN)}get blocked(){return this.disabled||this.formDisabled}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}willUpdate(){Number.isFinite(this.given)&&(this.given=this.value)}updated(){this.internals.setFormValue(String(this.value))}render(){const e=this.value,t=this.max>this.min?(e-this.min)/(this.max-this.min):0;return c`
      <div
        class=${g({base:!0,"is-readonly":this.readonly,"is-invalid":this.invalid,"is-blocked":this.blocked})}
        style="--_ratio:${t}"
      >
        <!-- 범위와 간격이 값보다 먼저 들어가야 브라우저가 값을 예전 범위로 자르지 않는다 -->
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${ye(String(e))}
          ?disabled=${this.blocked}
          aria-label=${le(this.accessibleName)}
          aria-invalid=${this.invalid?"true":d}
          aria-readonly=${this.readonly?"true":d}
          aria-describedby=${this.description?"description":d}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
        <div part="track" class="track" aria-hidden="true">
          <div part="fill" class="fill"></div>
        </div>
        <div part="thumb" class="thumb" aria-hidden="true"></div>
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}},Xe.formAssociated=!0,Xe.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Xe.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-slider-width, 160px);
        height: var(--onn-control-height-sm);
        vertical-align: middle;
      }

      .base {
        --_track: var(--onn-color-border-control);
        --_tone: var(--onn-color-primary);
        position: relative;
        display: flex;
        align-items: center;
        height: 100%;
        cursor: pointer;
      }

      /* 실제 input 은 전체 위에 투명하게 겹쳐 둔다 (누르기 · 포커스 · 화면낭독기의 위치) */
      input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        appearance: none;
        cursor: inherit;
      }
      /* 누르는 자리가 그린 손잡이와 같게: 너비가 같아야 끌 때 손잡이가 포인터를 정확히 따라온다 */
      input::-webkit-slider-thumb {
        width: 0.875rem;
        height: 0.875rem;
        appearance: none;
      }
      input::-moz-range-thumb {
        width: 0.875rem;
        height: 0.875rem;
        border: 0;
      }

      .track {
        flex: 1;
        height: 0.25rem;
        border-radius: var(--onn-radius-pill);
        background: var(--_track);
      }
      /* 왼쪽 끝에서 손잡이의 가운데까지 */
      .fill {
        width: calc(0.4375rem + (100% - 0.875rem) * var(--_ratio));
        height: 100%;
        border-radius: inherit;
        background: var(--_tone);
      }
      .thumb {
        position: absolute;
        inset-inline-start: calc((100% - 0.875rem) * var(--_ratio));
        width: 0.875rem;
        height: 0.875rem;
        border-radius: 50%;
        background: var(--_tone);
        /* 바탕색 고리로 트랙과 떨어져 보이게 한다 */
        box-shadow: 0 0 0 2px var(--onn-color-surface);
        /* 누르기는 겹쳐 둔 input 이 받는다 */
        pointer-events: none;
      }
      /* 테두리까지 20px — 조밀 단계의 높이 안에 들어간다 */
      input:focus-visible ~ .thumb {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 1px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      .base.is-readonly {
        --_tone: var(--onn-color-fg);
        cursor: default;
      }
      .base.is-invalid {
        --_tone: var(--onn-color-danger);
      }
      .base.is-blocked {
        --_track: var(--onn-color-disabled-border);
        --_tone: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Xe);ge([l({type:Number})],ne.prototype,"min",void 0);ge([l({type:Number})],ne.prototype,"max",void 0);ge([l({type:Number})],ne.prototype,"step",void 0);ge([l({type:Boolean,reflect:!0})],ne.prototype,"disabled",void 0);ge([l({type:Boolean,reflect:!0})],ne.prototype,"readonly",void 0);ge([l({reflect:!0})],ne.prototype,"name",void 0);ge([l()],ne.prototype,"label",void 0);ge([l({type:Boolean,reflect:!0})],ne.prototype,"invalid",void 0);ge([l()],ne.prototype,"description",void 0);ge([b()],ne.prototype,"given",void 0);ge([b()],ne.prototype,"formDisabled",void 0);ge([O("input")],ne.prototype,"inner",void 0);ge([l({type:Number})],ne.prototype,"value",null);ne=ge([y("onn-slider")],ne);var ke=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const fn=C`<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"></path>`;var Ze;let pe=(Ze=class extends v{constructor(){super(),this.max=5,this.readonly=!1,this.disabled=!1,this.name="",this.label="",this.invalid=!1,this.description="",this.required=!1,this.given=0,this.hovered=0,this.formDisabled=!1,this.handleLeave=()=>{this.hovered=0},this.handleKeydown=e=>{if(this.readonly||e.ctrlKey||e.altKey||e.metaKey)return;const t=this.scoreFor(e.key);t!==void 0&&(e.preventDefault(),this.pick(t))},this.internals=this.attachInternals()}get value(){return Math.min(Math.max(Math.round(this.given)||0,0),this.count)}set value(e){this.given=e}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}focus(e){var t;(t=this.tabStop)==null||t.focus(e)}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=Number(this.getAttribute("value"))}get blocked(){return this.disabled||this.formDisabled}get count(){return this.max>=1&&Number.isFinite(this.max)?Math.floor(this.max):5}get tabStop(){return this.renderRoot.querySelector('[tabindex="0"]')}willUpdate(){this.given=this.value}updated(){var t;const e=this.value;this.internals.setFormValue(e?String(e):""),this.required&&!e?this.internals.setValidity({valueMissing:!0},"필수 선택 항목입니다.",this.tabStop??void 0):this.internals.setValidity({}),(t=this.shadowRoot)!=null&&t.activeElement&&this.focus()}render(){const e=this.value,o=this.readonly||this.blocked?e:this.hovered||e,r=e||1;return c`
      <div
        part="base"
        class=${g({base:!0,"is-readonly":this.readonly,"is-invalid":this.invalid,"is-blocked":this.blocked})}
        role="radiogroup"
        aria-label=${this.label||d}
        aria-invalid=${this.invalid?"true":d}
        aria-required=${this.required?"true":d}
        aria-readonly=${this.readonly?"true":d}
        aria-disabled=${this.blocked?"true":d}
        aria-describedby=${this.description?"description":d}
        @pointerleave=${this.handleLeave}
        @keydown=${this.handleKeydown}
      >
        ${Array.from({length:this.count},(i,s)=>{const a=s+1,h=this.blocked?d:a===r?0:this.readonly?d:-1;return c`
            <div
              part="star"
              class=${g({star:!0,"is-filled":a<=o})}
              role="radio"
              tabindex=${h}
              aria-label="${a}점"
              aria-checked=${a===e?"true":"false"}
              aria-disabled=${this.blocked?"true":d}
              @pointerenter=${()=>this.hovered=a}
              @click=${()=>this.pick(a===this.value?0:a)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">${fn}</svg>
            </div>
          `})}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}scoreFor(e){const{value:t,count:o}=this;switch(e){case"ArrowRight":case"ArrowDown":return t===o?1:t+1;case"ArrowLeft":case"ArrowUp":return t>1?t-1:o;case"Home":return 1;case"End":return o;case" ":return t||1;case"Delete":case"Backspace":case"0":return 0;default:return}}pick(e){this.readonly||this.blocked||(this.hovered=0,e!==this.value&&(this.value=e,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0}))))}},Ze.formAssociated=!0,Ze.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Ze.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .base {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        /* 체크박스 · 라디오와 같은 글자 한 줄 높이 */
        height: 1.125rem;
        cursor: pointer;
      }

      .star {
        position: relative;
        flex: none;
        width: 1rem;
        height: 1rem;
        border-radius: var(--onn-radius-sm);
        color: var(--onn-color-border-control);
      }
      /* 별 사이의 빈틈도 누르는 자리로 만든다 */
      .star::after {
        position: absolute;
        inset: -1px;
        content: '';
      }
      .star.is-filled {
        color: var(--onn-color-warning);
      }
      /* 사이 2px 자리에 들어가 옆 별을 가리지 않는다 */
      .star:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 0;
      }

      svg {
        display: block;
        width: 100%;
        height: 100%;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .is-filled svg {
        fill: currentColor;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      .base.is-readonly {
        cursor: default;
      }
      .base.is-invalid svg {
        stroke: var(--onn-color-danger);
      }
      .base.is-blocked {
        cursor: not-allowed;
      }
      .base.is-blocked .star {
        color: var(--onn-color-disabled-border);
      }
      .base.is-blocked .star.is-filled {
        color: var(--onn-color-disabled-fg);
      }
      .base.is-blocked svg {
        stroke: currentColor;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Ze);ke([l({type:Number})],pe.prototype,"max",void 0);ke([l({type:Boolean,reflect:!0})],pe.prototype,"readonly",void 0);ke([l({type:Boolean,reflect:!0})],pe.prototype,"disabled",void 0);ke([l({reflect:!0})],pe.prototype,"name",void 0);ke([l()],pe.prototype,"label",void 0);ke([l({type:Boolean,reflect:!0})],pe.prototype,"invalid",void 0);ke([l()],pe.prototype,"description",void 0);ke([l({type:Boolean,reflect:!0})],pe.prototype,"required",void 0);ke([b()],pe.prototype,"given",void 0);ke([b()],pe.prototype,"hovered",void 0);ke([b()],pe.prototype,"formDisabled",void 0);ke([l({type:Number})],pe.prototype,"value",null);pe=ke([y("onn-rating")],pe);const Se=n=>n.split(" ").map(Number),nr={L:Se("7 10 15 20 26 18 20 24 30 18 20 24 26 30 22 24 28 30 28 28 28 28 30 30 26 28 30 30 30 30 30 30 30 30 30 30 30 30 30 30"),M:Se("10 16 26 18 24 16 18 22 22 26 30 22 22 24 24 28 28 26 26 26 26 28 28 28 28 28 28 28 28 28 28 28 28 28 28 28 28 28 28 28"),Q:Se("13 22 18 26 18 24 18 22 20 24 28 26 24 20 30 24 28 28 26 30 28 30 30 30 30 28 30 30 30 30 30 30 30 30 30 30 30 30 30 30"),H:Se("17 28 22 16 22 28 26 26 24 28 24 28 22 24 24 30 28 28 26 28 30 24 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30")},sr={L:Se("1 1 1 1 1 2 2 2 2 4 4 4 4 4 6 6 6 6 7 8 8 9 9 10 12 12 12 13 14 15 16 17 18 19 19 20 21 22 24 25"),M:Se("1 1 1 2 2 4 4 4 5 5 5 8 9 9 10 10 11 13 14 16 17 17 18 20 21 23 25 26 28 29 31 33 35 37 38 40 43 45 47 49"),Q:Se("1 1 2 2 4 4 6 6 8 8 8 10 12 16 12 17 16 18 21 20 23 23 25 27 29 34 34 35 38 40 43 45 48 51 53 56 59 62 65 68"),H:Se("1 1 2 4 4 4 5 6 8 8 11 11 16 16 18 16 19 21 25 25 25 34 30 32 35 37 40 42 45 48 51 54 57 60 63 66 70 74 77 81")},vn=Se("16 18 20 22 24 26 28 20 22 24 24 26 28 28 22 24 24 26 26 28 28 24 24 26 26 26 28 28 24 26 26 26 28 28"),bn={L:1,M:0,Q:3,H:2},gn=[(n,e)=>(n+e)%2===0,n=>n%2===0,(n,e)=>e%3===0,(n,e)=>(n+e)%3===0,(n,e)=>(Math.floor(n/2)+Math.floor(e/3))%2===0,(n,e)=>n*e%2+n*e%3===0,(n,e)=>(n*e%2+n*e%3)%2===0,(n,e)=>((n+e)%2+n*e%3)%2===0],Wi=new Uint8Array(510),wo=new Uint8Array(256);for(let n=0,e=1;n<255;n+=1)Wi[n]=Wi[n+255]=e,wo[e]=n,e=e&128?e<<1^285:e<<1;const ar=(n,e)=>n&&e?Wi[wo[n]+wo[e]]:0,mn=n=>{let e=[1];for(let t=0;t<n;t+=1){const o=[...e,0];e.forEach((r,i)=>{o[i+1]^=ar(r,Wi[t])}),e=o}return e.slice(1)},yn=(n,e)=>{const t=new Array(e.length).fill(0);for(const o of n){const r=o^t.shift();t.push(0),e.forEach((i,s)=>{t[s]^=ar(i,r)})}return t},Fo=(n,e,t)=>{let o=n<<t;for(let r=31-Math.clz32(o);r>=t;r-=1)o>>r&1&&(o^=e<<r-t);return n<<t|o},lr=n=>n===1?0:Math.floor(n/7)+2,wn=n=>{const e=17+4*n,t=lr(n);let o=e*e-3*64-2*(e-16)-31;return t&&(o-=(t*t-3)*25-(t-2)*2*5),n>=7&&(o-=2*18),Math.floor(o/8)},Uo=(n,e)=>wn(n)-nr[e][n-1]*sr[e][n-1],dr=n=>n<10?8:16,xn=(n,e,t)=>{const r=dr(e)===16?[n.length>>8,n.length&255,...n]:[n.length,...n],i=[];let s=4;for(const a of r)i.push(s<<4|a>>4),s=a&15;i.push(s<<4);for(let a=236;i.length<t;a^=253)i.push(a);return i},$n=(n,e,t)=>{const o=sr[t][e-1],r=mn(nr[t][e-1]),i=Math.floor(n.length/o),s=o-n.length%o,a=[];for(let p=0,f=0;p<o;p+=1){const E=f+i+(p<s?0:1);a.push(n.slice(f,E)),f=E}const h=a.map(p=>yn(p,r)),u=[];for(let p=0;p<=i;p+=1)for(const f of a)p<f.length&&u.push(f[p]);for(let p=0;p<r.length;p+=1)for(const f of h)u.push(f[p]);return u},kn=(n,e)=>{let t=0,o=0;const r=(i,s)=>{let a=0,h=-1,u=0;for(let p=0;p<e+4;p+=1){const f=p<e?n[i+p*s]:0;p<e&&(a=f===h?a+1:1,h=f,a===5?t+=3:a>5&&(t+=1)),u=(u<<1|f)&32767,(u>>4&127)===93&&(!(u>>11)||!(u&15))&&(t+=40)}};for(let i=0;i<e;i+=1)r(i*e,1),r(i,e);for(let i=0;i<n.length;i+=1){const s=n[i];o+=s,i%e<e-1&&i+e<n.length&&s===n[i+1]&&s===n[i+e]&&s===n[i+e+1]&&(t+=3)}return t+Math.floor(Math.abs(o*20-n.length*10)/n.length)*10},Cn=(n,e)=>{const t=new TextEncoder().encode(n);let o=1;for(;o<=40&&4+dr(o)+t.length*8>Uo(o,e)*8;)o+=1;if(o>40)return null;const r=17+4*o;let i=new Uint8Array(r*r);const s=new Uint8Array(r*r),a=(k,x,_)=>{i[k*r+x]=_?1:0,s[k*r+x]=1};for(let k=0;k<r;k+=1)a(6,k,k%2===0),a(k,6,k%2===0);for(const[k,x]of[[0,0],[0,r-7],[r-7,0]])for(let _=-1;_<=7;_+=1)for(let Q=-1;Q<=7;Q+=1){const[_e,Oe]=[k+_,x+Q];if(_e<0||Oe<0||_e>=r||Oe>=r)continue;const Eo=Math.max(Math.abs(_-3),Math.abs(Q-3));a(_e,Oe,Eo!==2&&Eo!==4)}const h=lr(o),u=o<7?0:vn[o-7],p=Array.from({length:h},(k,x)=>x===0?6:r-7-(h-1-x)*u);if(p.forEach((k,x)=>p.forEach((_,Q)=>{if(!(x===0&&(Q===0||Q===h-1)||x===h-1&&Q===0))for(let _e=-2;_e<=2;_e+=1)for(let Oe=-2;Oe<=2;Oe+=1)a(k+_e,_+Oe,Math.max(Math.abs(_e),Math.abs(Oe))!==1)})),o>=7){const k=Fo(o,7973,12);for(let x=0;x<18;x+=1){const[_,Q]=[Math.floor(x/3),r-11+x%3];a(_,Q,k>>x&1),a(Q,_,k>>x&1)}}const f=k=>{for(let x=0;x<15;x+=1){const _=k>>x&1;x<8?a(x<6?x:x+1,8,_):a(8,x===8?7:14-x,_),x<8?a(8,r-1-x,_):a(r-15+x,8,_)}a(r-8,8,!0)};f(0);const E=$n(xn(t,o,Uo(o,e)),o,e);let R=0,V=!0;for(let k=r-1;k>0;k-=2){k===6&&(k=5);for(let x=0;x<r;x+=1){const _=V?r-1-x:x;for(const Q of[k,k-1])s[_*r+Q]||(i[_*r+Q]=(E[R>>3]??0)>>7-(R&7)&1,R+=1)}V=!V}const N=gn.map(k=>i.map((x,_)=>s[_]||!k(Math.floor(_/r),_%r)?x:x^1)),De=N.map(k=>kn(k,r)),Ce=De.indexOf(Math.min(...De));return i=N[Ce],f(Fo(bn[e]<<3|Ce,1335,10)^21522),Array.from({length:r},(k,x)=>Array.from(i.subarray(x*r,(x+1)*r),Boolean))};var Mi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const On=["L","M","Q","H"],lo=4,Ko=128,Ho="QR 코드",Rn=(n,e)=>{const t=n===""?null:Cn(n,e);if(!t)return{value:n,level:e,state:n===""?"empty":"too-long",modules:0,path:""};let o="";return t.forEach((r,i)=>{for(let s=0;s<r.length;s+=1){if(!r[s])continue;const a=s;for(;r[s+1];)s+=1;const h=s+1-a;o+=`M${a+lo} ${i+lo}h${h}v1h-${h}z`}}),{value:n,level:e,state:"ok",modules:t.length+lo*2,path:o}},En=(n,e,t)=>{const o=Math.floor(n*e+.01),r=Math.floor(o/t);return r?{side:o,scale:r,offset:Math.floor((o-r*t)/2)}:{side:o,scale:o/t,offset:0}};var ni;let ui=(ni=class extends v{constructor(){super(...arguments),this.value="",this.label=Ho,this.size=Ko,this.errorCorrection="M",this.followRatio=()=>{var e;(e=this.ratioQuery)==null||e.removeEventListener("change",this.followRatio),this.ratioQuery=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),this.ratioQuery.addEventListener("change",this.followRatio),this.requestUpdate()}}connectedCallback(){super.connectedCallback(),this.followRatio()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.ratioQuery)==null||e.removeEventListener("change",this.followRatio)}get state(){return this.current.state}get current(){var o;const e=this.value??"",t=On.includes(this.errorCorrection)?this.errorCorrection:"M";return(((o=this.drawing)==null?void 0:o.value)!==e||this.drawing.level!==t)&&(this.drawing=Rn(e,t)),this.drawing}render(){var u;const{state:e,modules:t,path:o}=this.current,r=Number.isFinite(this.size)&&this.size>0?this.size:Ko,{side:i,scale:s,offset:a}=En(r,devicePixelRatio,t),h=i/devicePixelRatio;return c`
      <div part="base" class=${e==="ok"?"base drawn":"base"} style=${`width:${r}px;height:${r}px`}>
        ${e==="ok"?C`<svg
              part="image"
              class="image"
              role="img"
              aria-label=${((u=this.label)==null?void 0:u.trim())||Ho}
              style=${`width:${h}px;height:${h}px`}
              viewBox=${`0 0 ${i} ${i}`}
              shape-rendering="crispEdges"
            ><rect class="background" width=${i} height=${i}></rect><path
                class="modules"
                transform=${`translate(${a} ${a}) scale(${s})`}
                d=${o}
              ></path></svg>`:d}
      </div>
    `}},ni.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .image {
        display: block;
      }

      /* 색 값 예외(정의서 10절): 어두운 화면 · 고대비 모드에서도 밝은 바탕에 어두운 칸이어야 찍힌다 */
      .base {
        forced-color-adjust: none;
      }
      /* 그림은 자리보다 1화소 미만 작을 수 있다. 그 틈도 바탕색이다 */
      .drawn {
        background-color: var(--onn-qr-code-background, #ffffff);
      }
      .background {
        fill: var(--onn-qr-code-background, #ffffff);
      }
      .modules {
        fill: var(--onn-qr-code-color, #000000);
      }
    `],ni);Mi([l()],ui.prototype,"value",void 0);Mi([l()],ui.prototype,"label",void 0);Mi([l({type:Number})],ui.prototype,"size",void 0);Mi([l({attribute:"error-correction"})],ui.prototype,"errorCorrection",void 0);ui=Mi([y("onn-qr-code")],ui);var M=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Dn=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`,_n=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>`,cr={fromAttribute:n=>(n??"").split(",").map(e=>e.trim()).filter(e=>e!=="")},Wo=n=>n.trim().toLowerCase(),An=500;var Je;let S=(Je=class extends v{constructor(){super(),this.value=[],this.name="",this.placeholder="",this.disabled=!1,this.readonly=!1,this.required=!1,this.size="sm",this.invalid=!1,this.label="",this.description="",this.options=[],this.searchable=!1,this.childItems=[],this.formDisabled=!1,this.open=!1,this.text="",this.active=-1,this.typed="",this.typedAt=0,this.justComposed=!1,this.composing=!1,this.floating=new oo(this,{layer:()=>this.layer,anchor:()=>this.wrap,side:()=>"bottom",align:()=>"start",dismiss:()=>this.close()}),this.readChildren=()=>{this.childItems=xt(this)},this.keepFocus=e=>{e.target!==this.search&&e.preventDefault()},this.handleClick=()=>{this.open?this.close():this.show()},this.handleSearch=e=>{e.stopPropagation(),this.filter()},this.handleCompositionStart=()=>{this.composing=!0},this.handleCompositionEnd=()=>{this.composing=!1,this.justComposed=!0,this.open&&this.search.value!==this.text&&this.filter()},this.endComposing=()=>{this.justComposed=!1},this.handleSearchBlur=()=>{this.composing=!1,this.endComposing()},this.handleSearchKeydown=e=>{const{key:t}=e;if((this.composing||e.isComposing||e.keyCode===229)&&t!=="Tab"||t==="Enter"&&this.justComposed){t==="Escape"&&e.stopPropagation();return}this.handleKeydown(e)},this.handleKeyup=e=>{e.key===" "&&e.preventDefault()},this.handleKeydown=e=>{const{key:t}=e,o=t==="Enter"||t===" "&&!(this.open&&this.searchable),r=t==="ArrowDown"||t==="ArrowUp";if(t==="Escape"){if(!this.open)return;e.stopPropagation(),this.close()}else if(t==="Tab"){this.close();return}else if(o)e.repeat||this.press();else if(r)this.open?this.active=this.step(t==="ArrowDown"?1:-1):this.show(t==="ArrowUp");else{if(!this.open||this.searchable)return;if(t==="Home"||t==="End")this.active=this.edge(t==="Home"?0:-1);else if(t.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey)this.typeAhead(t,e.timeStamp);else return}e.preventDefault()},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate()),this.addEventListener("focusout",()=>this.close())}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect(),this.close()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=cr.fromAttribute(this.getAttribute("value")),this.close()}get blocked(){return this.disabled||this.formDisabled}get locked(){return this.blocked||this.readonly}get items(){return this.options.length>0?this.options:this.childItems}get chosen(){const e=new Set(this.value);return this.items.filter(t=>e.has(t.value))}get visible(){const e=Wo(this.text);return this.items.filter(t=>t.label.toLowerCase().includes(e))}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(t=>{var o;return((o=t.textContent)==null?void 0:o.trim())??""}).filter(Boolean).join(" ")||void 0}ordered(e){const t=new Set(e),o=this.items.map(r=>r.value).filter(r=>t.has(r));return[...new Set([...o,...t])]}willUpdate(e){Array.isArray(this.value)||(this.value=[]),this.open&&(this.locked||e.has("searchable"))&&this.close(),this.active>=this.visible.length&&(this.active=-1)}updated(e){var o,r;e.has("open")&&(this.open?(this.layer.style.minWidth=`${this.wrap.offsetWidth}px`,this.floating.show(),(o=this.search)==null||o.focus()):this.floating.hide()),this.open&&e.has("active")&&((r=this.renderRoot.querySelector(".is-active"))==null||r.scrollIntoView({block:"nearest"}));const t=this.ordered(this.value);if(this.name){const i=new FormData;for(const s of t)i.append(this.name,s);this.internals.setFormValue(i)}else this.internals.setFormValue(null);this.required&&t.length===0?this.internals.setValidity({valueMissing:!0},"하나 이상 골라야 합니다.",this.inner):this.internals.setValidity({})}render(){var h;const{visible:e,chosen:t}=this,o=this.accessibleName,r=t.map(u=>u.label).join(", "),i=t.length>1,s=[i?"chosen":"",this.description?"description":""].filter(Boolean).join(" "),a=this.open&&this.active>=0?`option-${this.active}`:d;return c`
      <div class="wrap" title=${r||d}>
        <button
          part="base"
          class=${g({"is-empty":t.length===0,"is-readonly":this.readonly,"is-invalid":this.invalid})}
          type="button"
          role="combobox"
          ?disabled=${this.blocked}
          aria-label=${le(o)}
          aria-haspopup="listbox"
          aria-expanded=${String(this.open)}
          aria-controls="listbox"
          aria-activedescendant=${this.searchable?d:a}
          aria-invalid=${this.invalid?"true":d}
          aria-required=${this.required?"true":d}
          aria-readonly=${this.readonly?"true":d}
          aria-describedby=${s||d}
          @click=${this.handleClick}
          @keydown=${this.handleKeydown}
          @keyup=${this.handleKeyup}
        ><span class="text">${((h=t[0])==null?void 0:h.label)??this.placeholder}</span>${i?c`<span class="more"> 외 ${t.length-1}</span>`:d}</button>
        <span class="chevron" aria-hidden="true">${Dn}</span>
      </div>
      <div class="layer" popover="manual" @mousedown=${this.keepFocus}>
        <div class="panel">
          ${this.searchable?c`<input
                part="search"
                class="search"
                type="text"
                size="1"
                role="combobox"
                autocomplete="off"
                spellcheck="false"
                placeholder="찾기"
                .value=${this.text}
                aria-label=${o?`${o} 찾기`:"찾기"}
                aria-autocomplete="list"
                aria-expanded=${String(this.open)}
                aria-controls="listbox"
                aria-activedescendant=${a}
                @input=${this.handleSearch}
                @keydown=${this.handleSearchKeydown}
                @keyup=${this.endComposing}
                @click=${this.endComposing}
                @blur=${this.handleSearchBlur}
                @compositionstart=${this.handleCompositionStart}
                @compositionend=${this.handleCompositionEnd}
              />`:d}
          <div
            part="listbox"
            id="listbox"
            class=${g({list:!0,"is-empty":e.length===0})}
            role="listbox"
            aria-multiselectable="true"
            aria-label=${le(o)}
          >
            ${e.map((u,p)=>{const f=t.includes(u);return c`
                <div
                  part="option"
                  id="option-${p}"
                  class=${g({option:!0,"is-active":p===this.active})}
                  role="option"
                  aria-selected=${String(f)}
                  aria-disabled=${u.disabled?"true":d}
                  @click=${()=>this.toggle(u)}
                  @mousemove=${()=>this.point(p)}
                >
                  <span part="control" class="box" aria-hidden="true">${f?_n:d}</span>
                  <span class="text">${u.label}</span>
                </div>
              `})}
          </div>
          ${e.length===0?c`<div class="none">맞는 항목이 없습니다</div>`:d}
        </div>
      </div>
      ${i?c`<span id="chosen" class="description">${r}</span>`:d}
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}show(e=!1){if(this.locked)return;this.open=!0,this.typed="";const t=this.items.indexOf(this.chosen.find(o=>!o.disabled));this.active=t>=0?t:this.edge(e?-1:0)}close(){var e;this.open&&(this.open=!1,this.text="",this.active=-1,this.composing=!1,(e=this.search)!=null&&e.matches(":focus")&&this.inner.focus())}toggle(e){if(e.disabled)return;const t=new Set(this.value);t.delete(e.value)||t.add(e.value),this.value=this.ordered(t),this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.value},bubbles:!0,composed:!0}))}press(){const e=this.visible[this.active];this.open?e&&this.toggle(e):this.show()}point(e){this.visible[e].disabled||(this.active=e)}get enabled(){return this.visible.flatMap((e,t)=>e.disabled?[]:[t])}edge(e){return this.enabled.at(e)??-1}step(e){const t=this.enabled,o=t.indexOf(this.active);return o<0?this.edge(e>0?0:-1):t[(o+e+t.length)%t.length]}typeAhead(e,t){this.typed=(t-this.typedAt<An?this.typed:"")+e.toLowerCase(),this.typedAt=t;const o=[...this.typed].every(p=>p===this.typed[0]),r=o?this.typed[0]:this.typed,i=this.enabled,s=i.indexOf(this.active),a=o?s+1:Math.max(s,0),u=i.map((p,f)=>i[(a+f)%i.length]).find(p=>Wo(this.visible[p].label).startsWith(r));u!==void 0&&(this.active=u)}filter(){this.text=this.search.value,this.active=this.edge(0)}},Je.formAssociated=!0,Je.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},Je.styles=[w,m`
      :host {
        display: inline-block;
        width: var(--onn-multi-select-width, 160px);
        vertical-align: middle;
      }

      .wrap {
        position: relative;
      }

      button {
        display: flex;
        align-items: center;
        width: 100%;
        height: var(--onn-control-height-sm);
        margin: 0;
        /* 오른쪽은 화살표 자리 */
        padding: 0 1.375rem 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
        /* ' 외 N' 앞의 빈칸을 남긴다 */
        white-space: pre;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) button {
        height: var(--onn-control-height-md);
      }
      button:focus {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }
      /* 좁으면 항목의 글자만 잘리고 '외 N' 은 남는다 */
      .text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .more {
        flex: none;
      }

      .chevron {
        position: absolute;
        top: 0;
        right: 0.3125rem;
        display: inline-flex;
        align-items: center;
        height: 100%;
        color: var(--onn-color-muted-fg);
        pointer-events: none;
      }
      .chevron svg {
        width: 0.875rem;
        height: 0.875rem;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 선택 없음 → 읽기 전용 → 오류 → 비활성 ---- */
      button.is-empty {
        color: var(--onn-color-muted-fg);
      }
      button.is-readonly {
        background: var(--onn-color-surface-header);
      }
      button.is-readonly + .chevron {
        display: none;
      }
      button.is-invalid {
        border-color: var(--onn-color-danger);
      }
      button:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
      button:disabled + .chevron {
        color: var(--onn-color-disabled-fg);
      }

      /* 맨 위 층에 뜨는 칸 (브라우저의 popover). 위아래 여백이 칸과의 거리다 */
      .layer {
        margin: 0;
        padding: var(--onn-space-1) 0;
        border: 0;
        background: transparent;
        overflow: visible;
      }

      .panel {
        display: flex;
        flex-direction: column;
        max-width: calc(100vw - var(--onn-space-4));
        max-height: 200px;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        box-shadow: var(--onn-shadow-overlay);
        color: var(--onn-color-fg);
      }

      .search {
        flex: none;
        height: var(--onn-control-height-sm);
        margin: var(--onn-space-1) var(--onn-space-1) 0;
        padding: 0 var(--onn-space-1-5);
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
      }
      .search::placeholder {
        color: var(--onn-color-muted-fg);
        opacity: 1;
      }
      /* 좁은 상자 안이라 테두리에 붙인다 */
      .search:focus {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -1px;
      }

      .list {
        min-height: 0;
        padding: var(--onn-space-1) 0;
        overflow-y: auto;
      }
      .list.is-empty {
        display: none;
      }

      .option {
        display: flex;
        align-items: center;
        gap: var(--onn-space-1);
        height: var(--onn-row-height-sm);
        padding: 0 var(--onn-space-2);
        white-space: nowrap;
        cursor: pointer;
      }
      .option.is-active {
        background: var(--onn-color-surface-hover);
      }
      .box {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 0.875rem;
        height: 0.875rem;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius-sm);
        background: var(--onn-color-surface);
        color: var(--onn-color-primary-fg);
      }
      .box svg {
        width: 0.625rem;
        height: 0.625rem;
      }
      .option[aria-selected='true'] .box {
        border-color: var(--onn-color-primary);
        background: var(--onn-color-primary);
      }
      .option[aria-disabled='true'] {
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }
      .option[aria-disabled='true'] .box {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }

      .none {
        height: var(--onn-row-height-sm);
        margin: var(--onn-space-1) 0;
        padding: 0 var(--onn-space-2);
        color: var(--onn-color-muted-fg);
        line-height: var(--onn-row-height-sm);
        white-space: nowrap;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],Je);M([l({converter:cr})],S.prototype,"value",void 0);M([l({reflect:!0})],S.prototype,"name",void 0);M([l()],S.prototype,"placeholder",void 0);M([l({type:Boolean,reflect:!0})],S.prototype,"disabled",void 0);M([l({type:Boolean,reflect:!0})],S.prototype,"readonly",void 0);M([l({type:Boolean,reflect:!0})],S.prototype,"required",void 0);M([l({reflect:!0})],S.prototype,"size",void 0);M([l({type:Boolean,reflect:!0})],S.prototype,"invalid",void 0);M([l()],S.prototype,"label",void 0);M([l()],S.prototype,"description",void 0);M([l({attribute:!1})],S.prototype,"options",void 0);M([l({type:Boolean,reflect:!0})],S.prototype,"searchable",void 0);M([b()],S.prototype,"childItems",void 0);M([b()],S.prototype,"formDisabled",void 0);M([b()],S.prototype,"open",void 0);M([b()],S.prototype,"text",void 0);M([b()],S.prototype,"active",void 0);M([O("button")],S.prototype,"inner",void 0);M([O(".search")],S.prototype,"search",void 0);M([O(".wrap")],S.prototype,"wrap",void 0);M([O(".layer")],S.prototype,"layer",void 0);S=M([y("onn-multi-select")],S);var ee=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Li="#000000",$i=n=>{if(typeof n!="string")return;const e=n.toLowerCase();if(/^#[0-9a-f]{6}$/.test(e))return e;if(/^#[0-9a-f]{3}$/.test(e))return e.replace(/[0-9a-f]/g,"$&$&")},jn={fromAttribute:n=>(n??"").split(";").map(e=>e.trim())};var et;let K=(et=class extends v{get value(){return this.color}set value(e){const t=$i(e);t&&(this.color=t,this.typed=t,this.committed=t)}constructor(){super(),this.swatches=[],this.hideText=!1,this.disabled=!1,this.readonly=!1,this.name="",this.size="sm",this.label="",this.invalid=!1,this.description="",this.color=Li,this.typed=Li,this.formDisabled=!1,this.committed=Li,this.handleOpen=e=>{this.readonly&&e.preventDefault()},this.handlePick=()=>{this.color=this.button.value,this.typed=this.color},this.handleType=()=>{this.typed=this.text.value;const e=this.typed.trim().replace(/^#/,"");e.length===6&&(this.color=$i(`#${e}`)??this.color)},this.commitText=()=>{this.color=$i(`#${this.typed.trim().replace(/^#/,"")}`)??this.color,this.typed=this.color,this.commit()},this.handleKeydown=e=>{var t;e.key==="Enter"&&(e.isComposing||e.keyCode===229||(this.commitText(),(t=this.form)==null||t.requestSubmit()))},this.commit=()=>{this.color!==this.committed&&(this.committed=this.color,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:this.color},bubbles:!0,composed:!0})))},this.internals=this.attachInternals(),this.addEventListener("focusin",()=>this.requestUpdate())}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=$i(this.getAttribute("value"))??Li}get blocked(){return this.disabled||this.formDisabled}get presets(){return this.readonly||!Array.isArray(this.swatches)?[]:[...new Set(this.swatches.map($i).filter(e=>e!==void 0))]}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(e=>{var t;return((t=e.textContent)==null?void 0:t.trim())??""}).filter(Boolean).join(" ")}updated(){this.internals.setFormValue(this.color)}render(){const{presets:e,accessibleName:t}=this,o=t||"색",r=this.invalid?"true":d,i=this.description?"description":d;return c`
      <div
        part="base"
        class=${g({group:!0,"is-readonly":this.readonly})}
        role="group"
        aria-label=${t||d}
      >
        <input
          part="button"
          class=${g({button:!0,"is-invalid":this.invalid})}
          type="color"
          .value=${ye(this.color)}
          ?disabled=${this.blocked}
          aria-label=${this.readonly?`${o} (읽기 전용)`:`${o} 고르기`}
          aria-invalid=${r}
          aria-describedby=${i}
          @click=${this.handleOpen}
          @input=${this.handlePick}
          @change=${this.commit}
        />
        ${this.hideText?d:c`<input
              part="text"
              class=${g({text:!0,"is-invalid":this.invalid})}
              type="text"
              .value=${ye(this.typed)}
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              ?disabled=${this.blocked}
              ?readonly=${this.readonly}
              aria-label=${`${o} 코드`}
              aria-invalid=${r}
              aria-describedby=${i}
              @input=${this.handleType}
              @blur=${this.commitText}
              @keydown=${this.handleKeydown}
            />`}
        ${e.length>0?c`<div class="swatches" role="group" aria-label="견본">
              ${e.map(s=>c`
                  <button
                    part="swatch"
                    class="swatch"
                    type="button"
                    style=${`background-color:${s}`}
                    aria-label=${s}
                    aria-pressed=${s===this.color?"true":"false"}
                    ?disabled=${this.blocked}
                    @click=${()=>this.choose(s)}
                  ></button>
                `)}
            </div>`:d}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}choose(e){this.color=e,this.typed=e,this.commit()}},et.formAssociated=!0,et.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},et.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .group,
      .swatches {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--onn-space-1-5);
        min-width: 0;
      }

      input {
        display: block;
        flex: none;
        height: var(--onn-control-height-sm);
        margin: 0;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
        appearance: none;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) input {
        height: var(--onn-control-height-md);
      }
      .text {
        width: 4.5rem;
        padding: 0 var(--onn-space-1-5);
        font-variant-numeric: tabular-nums;
      }
      .button {
        width: var(--onn-control-height-sm);
        padding: 0;
        overflow: hidden;
        cursor: pointer;
      }
      :host([size='md']) .button {
        width: var(--onn-control-height-md);
      }
      /* 브라우저가 색 둘레에 두는 여백과 테두리를 없애 버튼을 색으로 가득 채운다 */
      .button::-webkit-color-swatch-wrapper {
        padding: 0;
      }
      .button::-webkit-color-swatch {
        border: 0;
        border-radius: 0;
      }
      .button::-moz-color-swatch {
        border: 0;
        border-radius: 0;
      }

      .swatch {
        display: block;
        flex: none;
        width: 1.125rem;
        height: 1.125rem;
        margin: 0;
        padding: 0;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius-sm);
        cursor: pointer;
      }
      .swatch[aria-pressed='true'] {
        box-shadow:
          0 0 0 1px var(--onn-color-surface),
          0 0 0 3px var(--onn-color-fg);
      }

      input:focus-visible,
      .swatch:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }
      /* 고른 견본은 고리 바깥에 둘러 둘 다 보이게 한다 */
      .swatch[aria-pressed='true']:focus-visible {
        outline-offset: 3px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      .text:read-only {
        background: var(--onn-color-surface-header);
      }
      .group.is-readonly .button {
        cursor: default;
      }
      input.is-invalid {
        border-color: var(--onn-color-danger);
      }
      .group input:disabled,
      .swatch:disabled {
        border-color: var(--onn-color-disabled-border);
        cursor: not-allowed;
      }
      .text:disabled {
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
      }
      .swatch[aria-pressed='true']:disabled {
        box-shadow:
          0 0 0 1px var(--onn-color-surface),
          0 0 0 3px var(--onn-color-disabled-fg);
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],et);ee([l()],K.prototype,"value",null);ee([l({converter:jn})],K.prototype,"swatches",void 0);ee([l({type:Boolean,reflect:!0,attribute:"hide-text"})],K.prototype,"hideText",void 0);ee([l({type:Boolean,reflect:!0})],K.prototype,"disabled",void 0);ee([l({type:Boolean,reflect:!0})],K.prototype,"readonly",void 0);ee([l({reflect:!0})],K.prototype,"name",void 0);ee([l({reflect:!0})],K.prototype,"size",void 0);ee([l()],K.prototype,"label",void 0);ee([l({type:Boolean,reflect:!0})],K.prototype,"invalid",void 0);ee([l()],K.prototype,"description",void 0);ee([b()],K.prototype,"color",void 0);ee([b()],K.prototype,"typed",void 0);ee([b()],K.prototype,"formDisabled",void 0);ee([O(".button")],K.prototype,"button",void 0);ee([O(".text")],K.prototype,"text",void 0);K=ee([y("onn-color-picker")],K);var te=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const co=6,Bn=12;var tt;let H=(tt=class extends v{constructor(){super(),this.value="",this.length=co,this.type="numeric",this.mask=!1,this.disabled=!1,this.readonly=!1,this.name="",this.autocomplete="one-time-code",this.size="sm",this.label="",this.invalid=!1,this.description="",this.required=!1,this.active=-1,this.formDisabled=!1,this.pointing=!1,this.handleFocusIn=e=>{const t=this.boxes,o=t.indexOf(e.target),i=!t.includes(e.relatedTarget)&&!this.pointing?this.entry:Math.min(o,this.entry);if(i!==o){t[i].focus();return}this.active=o,t[o].select()},this.handleFocusOut=e=>{this.boxes.includes(e.relatedTarget)||(this.active=-1)},this.handleMouseDown=e=>{const t=this.boxes.indexOf(e.target);t<0||this.blocked||(e.preventDefault(),this.pointing=!0,this.boxes[t].focus(),this.pointing=!1)},this.selectBox=e=>{e.target.select()},this.handleKeydown=e=>{var a;if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){(a=this.form)==null||a.requestSubmit();return}const t=this.boxes,o=t.indexOf(e.target);if(e.key==="Backspace"&&o>0&&!t[o].value&&!this.readonly){t[o-1].focus();return}const r=e.ctrlKey||e.altKey||e.metaKey||e.shiftKey,i={ArrowLeft:Math.max(o-1,0),ArrowRight:Math.min(o+1,this.entry),Home:0,End:this.entry},s=r?void 0:i[e.key];if(s===void 0){this.selectBox(e);return}e.preventDefault(),t[s].focus()},this.handleInput=e=>{const t=e.target;e.isComposing&&this.clean(t.value)===""||this.apply(t)},this.handleCompositionEnd=e=>{this.apply(e.target)},this.internals=this.attachInternals()}get form(){return this.internals.form}checkValidity(){return this.internals.checkValidity()}reportValidity(){return this.internals.reportValidity()}formDisabledCallback(e){this.formDisabled=e,ue(this)}formResetCallback(){this.value=this.getAttribute("value")??""}get blocked(){return this.disabled||this.formDisabled}get count(){const e=Math.trunc(Number(this.length??co));return Number.isNaN(e)?co:Math.min(Math.max(e,1),Bn)}get entry(){return Math.min(this.value.length,this.count-1)}get boxes(){return[...this.renderRoot.querySelectorAll("input")]}get focused(){var e;return this.boxes.indexOf((e=this.shadowRoot)==null?void 0:e.activeElement)}get accessibleName(){return this.label?this.label:[...this.internals.labels].map(e=>{var t;return((t=e.textContent)==null?void 0:t.trim())??""}).filter(Boolean).join(" ")}clean(e){return e.replace(this.type==="text"?/[^A-Za-z0-9]/g:/[^0-9]/g,"")}willUpdate(e){(e.has("value")||e.has("length")||e.has("type"))&&(this.value=this.clean(String(this.value??"")).slice(0,this.count))}updated(){const{boxes:e,focused:t,entry:o,value:r,count:i}=this;this.internals.setFormValue(r),this.required&&r===""?this.internals.setValidity({valueMissing:!0},"필수 입력 항목입니다.",e[o]):this.required&&r.length<i?this.internals.setValidity({tooShort:!0},`${i}자리를 모두 입력하세요.`,e[o]):this.internals.setValidity({}),t>o?e[o].focus():t>=0&&e[t].select()}render(){const{count:e,value:t,entry:o}=this,r=this.active<0?o:this.active;return c`
      <div
        part="base"
        class="group"
        role="group"
        aria-label=${this.accessibleName||d}
        aria-describedby=${this.description?"description":d}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
        @mousedown=${this.handleMouseDown}
        @keydown=${this.handleKeydown}
        @paste=${this.selectBox}
        @input=${this.handleInput}
        @compositionend=${this.handleCompositionEnd}
      >
        ${Array.from({length:e},(i,s)=>c`
            <input
              part="box"
              class=${g({"is-invalid":this.invalid})}
              type=${this.mask?"password":"text"}
              inputmode=${this.type==="text"?"text":"numeric"}
              autocomplete=${s===0?this.autocomplete:"off"}
              autocapitalize="off"
              spellcheck="false"
              tabindex=${s===r?0:-1}
              .value=${ye(t[s]??"")}
              ?disabled=${this.blocked}
              ?readonly=${this.readonly}
              ?required=${this.required}
              aria-label=${`${e}자리 중 ${s+1}번째`}
              aria-invalid=${this.invalid?"true":d}
            />
          `)}
      </div>
      ${this.description?c`<span id="description" class="description">${this.description}</span>`:d}
    `}apply(e){const t=this.boxes.indexOf(e),o=this.value,r=this.clean(e.value);let i=t;if(e.value==="")this.value=o.slice(0,t)+o.slice(t+1);else if(r){const h=t+r.length;this.value=(o.slice(0,t)+r+o.slice(h)).slice(0,this.count),i=Math.min(h,this.entry)}if(this.requestUpdate(),i!==t&&this.focused===t&&this.boxes[i].focus(),this.value===o)return;const s=o.length<this.count&&this.value.length===this.count,{value:a}=this;this.notify("onn-change",a),s&&this.notify("onn-complete",a)}notify(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{value:t},bubbles:!0,composed:!0}))}},tt.formAssociated=!0,tt.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},tt.styles=[w,m`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .group {
        display: flex;
        gap: var(--onn-space-1);
      }

      input {
        display: block;
        width: var(--onn-control-height-sm);
        height: var(--onn-control-height-sm);
        margin: 0;
        padding: 0;
        border: 1px solid var(--onn-color-border-control);
        border-radius: var(--onn-radius);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
        font: inherit;
        font-variant-numeric: tabular-nums;
        letter-spacing: normal;
        text-align: center;
        appearance: none;
        transition: border-color var(--onn-duration);
      }
      :host([size='md']) input {
        width: var(--onn-control-height-md);
        height: var(--onn-control-height-md);
      }
      /* 칸 사이가 4px 이라 1px 만 띄운다 — 2px 를 띄우면 옆 칸에 닿는다 */
      input:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 1px;
      }

      /* ---- 상태. 뒤에 올수록 우선한다: 읽기 전용 → 오류 → 비활성 ---- */
      input:read-only {
        background: var(--onn-color-surface-header);
      }
      input.is-invalid {
        border-color: var(--onn-color-danger);
      }
      input:disabled {
        border-color: var(--onn-color-disabled-border);
        background: var(--onn-color-disabled-bg);
        color: var(--onn-color-disabled-fg);
        cursor: not-allowed;
      }

      .description {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],tt);te([l()],H.prototype,"value",void 0);te([l({type:Number})],H.prototype,"length",void 0);te([l()],H.prototype,"type",void 0);te([l({type:Boolean,reflect:!0})],H.prototype,"mask",void 0);te([l({type:Boolean,reflect:!0})],H.prototype,"disabled",void 0);te([l({type:Boolean,reflect:!0})],H.prototype,"readonly",void 0);te([l({reflect:!0})],H.prototype,"name",void 0);te([l()],H.prototype,"autocomplete",void 0);te([l({reflect:!0})],H.prototype,"size",void 0);te([l()],H.prototype,"label",void 0);te([l({type:Boolean,reflect:!0})],H.prototype,"invalid",void 0);te([l()],H.prototype,"description",void 0);te([l({type:Boolean,reflect:!0})],H.prototype,"required",void 0);te([b()],H.prototype,"active",void 0);te([b()],H.prototype,"formDisabled",void 0);H=te([y("onn-otp-input")],H);var vi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Sn=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="3" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>`;var si;let mt=(si=class extends v{constructor(){super(...arguments),this.value="",this.label="",this.orientation="horizontal",this.clickable=!1,this.steps=[],this.hadFocus=!1,this.readChildren=()=>{this.steps=xt(this)}}connectedCallback(){super.connectedCallback(),this.observer=$t(this,this.readChildren),this.readChildren()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect()}willUpdate(){var e;this.hadFocus=!!((e=this.shadowRoot)!=null&&e.activeElement)}updated(){var e;this.hadFocus&&!this.shadowRoot.activeElement&&((e=this.renderRoot.querySelector("[aria-current]"))==null||e.focus())}render(){const e=Math.max(0,this.steps.findIndex(t=>t.value===this.value));return c`
      <ol part="base" class="base" role="list" aria-label=${this.label||d}>
        ${this.steps.map((t,o)=>{const r=o<e,i=o===e,s=c`
            <span part="indicator" class="indicator" aria-hidden="true">${r?Sn:o+1}</span>
            <span part="label" class="label">${t.label}</span>
            ${r?c`<span class="status">완료</span>`:d}
          `;return c`<li
            class="item ${r?"is-done":i?"is-current":"is-upcoming"}"
            aria-current=${i?"step":d}
            tabindex=${i&&this.clickable?"-1":d}
          >
            ${r&&this.clickable?c`<button part="step" class="step" type="button" @click=${()=>this.goBack(t.value)}>
                  ${s}
                </button>`:c`<div part="step" class="step">${s}</div>`}
            ${o<this.steps.length-1?c`<span part="line" class="line"></span>`:d}
          </li>`})}
      </ol>
    `}goBack(e){this.value=e,this.dispatchEvent(new CustomEvent("onn-change",{detail:{value:e},bubbles:!0,composed:!0}))}},si.styles=[w,m`
      :host {
        display: block;
      }

      .base {
        display: flex;
        margin: 0;
        padding: 0;
      }
      .item {
        display: flex;
        flex: 1 1 0;
        align-items: center;
        min-width: 0;
        outline: none;
      }

      .step {
        /* 보이지 않는 글("완료")의 기준 자리 */
        position: relative;
        display: flex;
        flex: 0 1 auto;
        align-items: center;
        gap: var(--onn-space-1-5);
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--onn-radius-sm);
        background: transparent;
        color: var(--onn-color-fg);
        font: inherit;
        letter-spacing: inherit;
        text-align: left;
      }
      button.step {
        cursor: pointer;
      }
      button.step:hover .label {
        text-decoration: underline;
      }
      /* 되돌아간 뒤에는 포커스가 단계(li)에 있다. 테두리는 버튼일 때와 같은 자리에 그린다 */
      button.step:focus-visible,
      .item:focus-visible .step {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: 2px;
      }

      .indicator {
        display: flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 1.125rem;
        height: 1.125rem;
        border-radius: 50%;
        background: var(--onn-color-primary);
        color: var(--onn-color-primary-fg);
        font-size: var(--onn-font-size-caption);
      }
      .indicator svg {
        width: 0.75rem;
        height: 0.75rem;
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .is-current .label {
        font-weight: 700;
      }
      .is-upcoming .indicator {
        border: 1px solid var(--onn-color-border-control);
        background: transparent;
        color: var(--onn-color-muted-fg);
      }
      .is-upcoming .label {
        color: var(--onn-color-muted-fg);
      }

      .line {
        flex: 1 0 var(--onn-space-3);
        height: 2px;
        margin: 0 var(--onn-space-2);
        background: var(--onn-color-border);
      }
      .is-done .line {
        background: var(--onn-color-primary);
      }

      :host([orientation='vertical']) .base {
        flex-direction: column;
      }
      :host([orientation='vertical']) .item {
        flex: none;
        flex-direction: column;
        align-items: flex-start;
      }
      :host([orientation='vertical']) .step {
        max-width: 100%;
      }
      /* 동그라미(18px)의 가운데에 2px 선 */
      :host([orientation='vertical']) .line {
        flex: none;
        width: 2px;
        height: var(--onn-space-3);
        margin: 0 0 0 0.5rem;
      }

      .status {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `],si);vi([l()],mt.prototype,"value",void 0);vi([l()],mt.prototype,"label",void 0);vi([l({reflect:!0})],mt.prototype,"orientation",void 0);vi([l({type:Boolean,reflect:!0})],mt.prototype,"clickable",void 0);vi([b()],mt.prototype,"steps",void 0);mt=vi([y("onn-stepper")],mt);var bi=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const Pn=C`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;var ai;let yt=(ai=class extends v{constructor(){super(...arguments),this.heading="",this.open=!1,this.disabled=!1,this.level=3,this.region=!0,this.toggle=()=>{this.disabled||(this.open=!this.open,this.dispatchEvent(new CustomEvent("onn-toggle",{detail:{open:this.open},bubbles:!0,composed:!0})))}}focus(e){var t;(t=this.renderRoot.querySelector("button"))==null||t.focus(e)}render(){return c`
      <div role="heading" aria-level=${this.level}>
        <button
          part="header"
          class="header"
          type="button"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="body"
          ?disabled=${this.disabled}
          @click=${this.toggle}
        >
          <span class="chevron">${Pn}</span>
          <span part="heading" class="heading" id="heading">${this.heading}</span>
        </button>
      </div>
      <div
        part="body"
        class="body"
        id="body"
        role=${this.region?"region":"group"}
        aria-labelledby="heading"
        ?hidden=${!this.open}
      >
        <slot></slot>
      </div>
    `}},ai.styles=[w,m`
      :host {
        display: block;
      }

      .header {
        display: flex;
        align-items: center;
        gap: var(--onn-space-1);
        width: 100%;
        height: var(--onn-control-height-md);
        margin: 0;
        padding: 0 var(--onn-space-3);
        border: 0;
        background: var(--onn-color-surface-header);
        color: var(--onn-color-fg);
        font: inherit;
        font-weight: 700;
        letter-spacing: inherit;
        cursor: pointer;
        /* 긴 제목이 상자의 너비를 늘리지 않게 한다 (grid · flex 안에서도) */
        contain: inline-size;
      }
      .header:focus-visible {
        outline: 2px solid var(--onn-color-ring);
        outline-offset: -2px;
      }

      .chevron {
        width: 1rem;
        height: 1rem;
        color: var(--onn-color-muted-fg);
        transform: rotate(-90deg);
        transition: transform var(--onn-duration);
      }
      :host([open]) .chevron {
        transform: rotate(0deg);
      }
      @media (prefers-reduced-motion: reduce) {
        .chevron {
          transition: none;
        }
      }
      .heading {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .header:disabled {
        color: var(--onn-color-disabled-fg);
        cursor: default;
      }
      .header:disabled .chevron {
        color: inherit;
      }

      .body {
        padding: var(--onn-space-3);
        border-top: 1px solid var(--onn-color-border);
        background: var(--onn-color-surface);
        color: var(--onn-color-fg);
      }
    `],ai);bi([l()],yt.prototype,"heading",void 0);bi([l({type:Boolean,reflect:!0})],yt.prototype,"open",void 0);bi([l({type:Boolean,reflect:!0})],yt.prototype,"disabled",void 0);bi([l({attribute:!1})],yt.prototype,"level",void 0);bi([l({attribute:!1})],yt.prototype,"region",void 0);yt=bi([y("onn-accordion-item")],yt);var Ro=function(n,e,t,o){var r=arguments.length,i=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var a=n.length-1;a>=0;a--)(s=n[a])&&(i=(r<3?s(i):r>3?s(e,t,i):s(e,t))||i);return r>3&&i&&Object.defineProperty(e,t,i),i};const zn=6;var li;let Qi=(li=class extends v{constructor(){super(),this.multiple=!1,this.headingLevel=3,this.opened=new Set,this.handleMutations=e=>{for(const{target:t}of e)this.opened.add(t);this.requestUpdate()},this.handleToggle=e=>{const{items:t}=this,o=e.target;if(this.multiple||!t.includes(o)||!o.open)return;const r=t.filter(i=>i!==o&&i.open);for(const i of r)i.open=!1;for(const i of r)i.dispatchEvent(new CustomEvent("onn-toggle",{detail:{open:!1},bubbles:!0,composed:!0}))},this.handleKeydown=e=>{const t=this.items.filter(i=>!i.disabled&&!i.hidden),o=t.indexOf(e.target);if(o<0)return;let r;if(e.key==="ArrowDown")r=t[(o+1)%t.length];else if(e.key==="ArrowUp")r=t[(o-1+t.length)%t.length];else if(e.key==="Home")r=t[0];else if(e.key==="End")r=t[t.length-1];else return;e.preventDefault(),r.focus()},this.addEventListener("onn-toggle",this.handleToggle,{capture:!0}),this.addEventListener("keydown",this.handleKeydown)}connectedCallback(){super.connectedCallback(),this.observer=new MutationObserver(this.handleMutations),this.observer.observe(this,{childList:!0,subtree:!0,attributeFilter:["open"]}),this.requestUpdate()}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.observer)==null||e.disconnect()}get items(){return[...this.children].filter(e=>e.localName==="onn-accordion-item")}willUpdate(){const{items:e}=this;for(const i of this.opened)(!i.open||!e.includes(i))&&this.opened.delete(i);for(const i of e)i.open&&this.opened.add(i);if(!this.multiple){const i=[...this.opened].at(-1);for(const s of this.opened)s!==i&&(s.open=!1)}const{headingLevel:t}=this,o=Number.isInteger(t)&&t>=2&&t<=6?t:3,r=!this.multiple||e.length<=zn;for(const i of e)i.level=o,i.region=r}render(){return c`<div part="base" class="base"><slot></slot></div>`}},li.styles=[w,m`
      :host {
        display: block;
      }

      /* 칸 사이의 선은 1px 틈으로 비치는 바탕이다: 감춘 칸의 선이 남지 않는다 */
      .base {
        display: flex;
        flex-direction: column;
        gap: 1px;
        border: 1px solid var(--onn-color-border);
        border-radius: var(--onn-radius);
        background: var(--onn-color-border);
        /* 제목 줄의 바탕이 둥근 모서리 밖으로 나가지 않게 한다 */
        overflow: hidden;
      }
    `],li);Ro([l({type:Boolean,reflect:!0})],Qi.prototype,"multiple",void 0);Ro([l({type:Number,attribute:"heading-level"})],Qi.prototype,"headingLevel",void 0);Qi=Ro([y("onn-accordion")],Qi);export{Qi as OnnAccordion,yt as OnnAccordionItem,qi as OnnAlert,hi as OnnAppShell,Fi as OnnBadge,uo as OnnBreadcrumb,F as OnnButton,ie as OnnCheckbox,ce as OnnCheckboxGroup,K as OnnColorPicker,B as OnnCombobox,A as OnnDataTable,re as OnnDatePicker,U as OnnDateRange,Ee as OnnDialog,Ai as OnnDivider,po as OnnDock,Ae as OnnDropdownMenu,it as OnnField,q as OnnFileUpload,Ui as OnnFormActions,I as OnnInput,Oi as OnnLink,ot as OnnMessageDialog,S as OnnMultiSelect,P as OnnNumberInput,H as OnnOtpInput,Di as OnnPageHeader,ci as OnnPagination,rt as OnnPanel,at as OnnPopover,nt as OnnProgress,ui as OnnQrCode,oe as OnnRadioGroup,pe as OnnRating,gt as OnnSearchPanel,G as OnnSelect,pi as OnnSkeleton,ne as OnnSlider,Ri as OnnSpinner,he as OnnSplitPane,mt as OnnStepper,de as OnnSwitch,di as OnnTabPanel,Ti as OnnTabs,X as OnnTextarea,ji as OnnThemeSwitcher,Ei as OnnToast,_i as OnnToolbar,st as OnnTooltip,Pe as OnnTree};
