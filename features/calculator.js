// Parse the four arithmetic operations directly. A sign belongs to its operand,
// including a parenthesized operand, and never changes the preceding operator.
export function calculate(expression) {
  const text=String(expression).trim().replace(/[×x]/gi,'*').replaceAll('÷','/').replaceAll('−','-');
  if (!text) return {value:'0'};
  if (text.length>512) return {error:'Expression is too long'};
  let i=0;
  const peek=()=>{
    while (i<text.length && /\s/.test(text[i])) i++;
    return text[i];
  };
  function operand() {
    let sign=1;
    while (peek()==='-' || peek()==='+') {
      if (text[i++]==='-') sign=-sign;
    }
    if (peek()==='(') {
      i++;
      const value=sum();
      if (peek()!==')') throw Error('Missing closing bracket');
      i++;
      return sign*value;
    }
    const number=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(text.slice(i));
    if (!number) throw Error('Enter a number');
    i+=number[0].length;
    return sign*Number(number[0]);
  }
  function product() {
    let value=operand();
    while (peek()==='*' || peek()==='/') {
      const op=text[i++];
      const other=operand();
      if (op==='/' && other===0) throw Error('Cannot divide by zero');
      value=op==='*'?value*other:value/other;
    }
    return value;
  }
  function sum() {
    let value=product();
    while (peek()==='+' || peek()==='-') {
      const op=text[i++];
      const other=product();
      value=op==='+'?value+other:value-other;
    }
    return value;
  }
  try {
    const value=sum();
    if (peek()) return {error:'Check the expression'};
    if (!Number.isFinite(value)) return {error:'Result out of range'};
    return {value:String(Number(value.toPrecision(15)))};
  } catch (error) {
    return {error:error.message};
  }
}

export function bindCalculator(editor,widget) {
  if (widget.dataset.calculatorBound) return;
  widget.dataset.calculatorBound='true';
  const input=widget.querySelector('.one-button-calculator-input');
  const keys=widget.querySelector('.one-button-calculator-keys');
  let complete=false;
  function apply(expression,result='') {
    if (input.value!==expression) input.value=expression;
    editor.setWidgetSettings(widget.dataset.id,{expression,result},'calculator');
  }
  function evaluate() {
    const expression=input.value.trim();
    if (!expression) return;
    const {value,error}=calculate(expression);
    complete=!error;
    apply(error?expression:value,error || expression+' =');
    if (!error) input.setSelectionRange(input.value.length,input.value.length);
  }
  input.addEventListener('input',()=>{
    complete=false;
    apply(input.value);
  });
  input.addEventListener('keydown',event=>{
    if (event.key==='Enter' || event.key==='=') {
      event.preventDefault();
      evaluate();
    } else if (complete && !event.ctrlKey && !event.metaKey && /^[\d.(]$/.test(event.key)) {
      input.select();
    } else if (event.key.startsWith('Arrow') || event.key==='Home') complete=false;
  });
  input.addEventListener('pointerdown',()=>{complete=false;});
  keys.addEventListener('mousedown',event=>event.preventDefault());
  keys.addEventListener('click',event=>{
    const key=event.target.closest('[data-calc-key]')?.dataset.calcKey;
    if (!key || editor.isEditMode) return;
    if (key==='=') return evaluate();
    if (key==='C') {
      complete=false;
      apply('');
      return;
    }
    const replace=complete && /^[\d.(]$/.test(key);
    complete=false;
    let start=replace?0:input.selectionStart, end=replace?input.value.length:input.selectionEnd;
    if (key==='⌫' && start===end) start=Math.max(0,start-1);
    const insert=key==='⌫'?'':key;
    const text=input.value.slice(0,start)+insert+input.value.slice(end);
    if (text.length>input.maxLength) return;
    apply(text);
    input.setSelectionRange(start+insert.length,start+insert.length);
    input.scrollLeft=input.scrollWidth;
  });
}
