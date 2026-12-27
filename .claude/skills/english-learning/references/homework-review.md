# ★ 作業複習 Homework Review 區塊範本

由 SKILL.md「共用：教材內容規範」引用。課堂筆記含作業複習時一律照此格式。

- 標題列用橘紅色（`.star` class），文字為「★ MM/DD 作業複習 Homework Review」
- 標題下方**直接接**有序清單 `<ol>`，每一題一個 `<li>`，**不要**額外加「N. 關於「...」的...」這種小標題，**也不需要**額外的開場段落或前言文字（標題後直接是第 1 題）
- **作業有幾題就全部列出**：若課堂對話中可以找到完整的作業原句（例如學生交了 5 句作業），**全部 5 句都要列入** `<ol>`，不能只列出老師有訂正的那一句。沒被訂正的句子若文法正確，文法解說就寫「這句話文法正確」，再說明句中的重點文法/用法即可；只有被訂正的句子才需要在文法解說中加入訂正建議
- 每個 `<li>` 的固定結構（外層是整段「原句」敘述，內層是開頭的項目符號清單）：
  ```html
  <li><b>原句：</b>[英文原句]
    <ul>
      <li><b>中文：</b>[中文翻譯]</li>
      <li><b>文法解說：</b>[視情況決定的開場說明文字，可為空]
        <!-- 視情況加入第三層 <ul>，列出細項重點 -->
        <ul>
          <li>[重點說明文字，視情況包含 0~多個 <span class="kw">...</span> 標記]</li>
          <li>（可有第二、第三條...）</li>
        </ul>
      </li>
    </ul>
  </li>
  ```
- **彈性規則（依實際內容判斷，不要硬套單一樣式）**：
  - 若該句的文法重點可以一句話講完，`文法解說：` 後直接接說明文字，**不需要**第三層 `<ul>`（例：「siren 指的是『警報器』或『警報聲』。」）
  - 若該句有多個重點，`文法解說：` 後可留空（直接接 `<ul>` 列出 2~3 條），或先寫一句開場說明再接 `<ul>`，兩種寫法皆可，依語意通順為準
  - `<span class="kw">`（淺綠色螢光標記 `#D9EAD3` + 粗體）只標在**該句真正的核心文法重點**（不定詞、被動語態、固定搭配、道地用法、子句結構等），**不要每條都硬塞 kw**——若某條只是單字字義說明（如 tornado = 龍捲風），不需要 highlight
- `.kw` CSS：
  ```css
  .kw { background-color: #D9EAD3; font-weight: bold; }
  ```

### 範例集（取自 20260609 筆記第 1～7 題，涵蓋各種變化型）

**簡單型（無第三層 `<ul>`，文法解說一句話）：**
```html
<li><b>原句：</b>My phone made a loud siren sound when it received the earthquake warning.
  <ul>
    <li><b>中文：</b>當手機收到地震預警時，發出了巨大的警報聲。</li>
    <li><b>文法解說：</b><span class="kw">siren</span> 指的是「警報器」或「警報聲」。</li>
  </ul>
</li>
```

**文法解說留空 + 第三層條列（部分條目有 kw，部分沒有）：**
```html
<li><b>原句：</b>The weather forecast says a typhoon will hit Taiwan tomorrow.
  <ul>
    <li><b>中文：</b>天氣預報說明天將會有颱風登陸台灣。</li>
    <li><b>文法解說：</b>
      <ul>
        <li><span class="kw">The weather forecast says...</span> 是英文中很道地的用法，字面意思是「天氣預報說」，後面省略了連接詞 that。</li>
        <li>英文中要表達颱風「登陸」，最常用的動詞就是 hit（侵襲/打擊）或 make landfall。</li>
        <li>因為事情發生在明天（tomorrow），所以名詞子句內部使用未來式 will hit。</li>
      </ul>
    </li>
  </ul>
</li>
```

**文法解說有開場句（含 inline kw）+ 第三層條列：**
```html
<li><b>原句：</b>The equipment was delivered late, and it messed up our plan for the new factory in Vietnam.
  <ul>
    <li><b>中文：</b>設備太晚送達了，這搞砸了我們在越南新工廠的計劃。</li>
    <li><b>文法解說：</b>was delivered late 是被動語態<span class="kw">（be動詞 + 過去分詞）</span>，表示設備「被送達」得太晚。
      <ul>
        <li>片語 <span class="kw">mess up</span> 意思是「搞砸」或「弄亂」，在這裡當作過去式動詞使用。</li>
        <li><span class="kw">plan for...</span> 表示「針對......的計劃」。</li>
      </ul>
    </li>
  </ul>
</li>
```

**完整型（開場句 + 第三層條列，全部重點皆含 kw）：**
```html
<li><b>原句：</b>I wore a mask to protect myself because of the sandstorm.
  <ul>
    <li><b>中文：</b>因為沙塵暴的關係，我戴上口罩來保護自己。</li>
    <li><b>文法解說：</b>wore 是動詞 wear（穿/戴）的過去式。
      <ul>
        <li><span class="kw">to protect 是不定詞（to + V）</span>，在這裡用來表示「目的」（為了保護……）。</li>
        <li><span class="kw">because of</span> 後面只能接<span class="kw">「名詞」或「代名詞」</span>（如 <i>the sandstorm</i>），用來表示原因；而單純的 because 後面則必須接完整的「子句」（有主詞+動詞）。</li>
      </ul>
    </li>
  </ul>
</li>
```
