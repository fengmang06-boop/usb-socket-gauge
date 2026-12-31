const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const script=fs.readFileSync(__dirname+'/gauge.html','utf8').split('<script>')[1].split('</script>')[0]
const form={elements:[],append(el){this.elements.push(el.field)}},output={}
vm.runInNewContext(script,{document:{getElementById:id=>id==='gauge'?form:output,createElement:()=>({style:{},append(field){this.field=field},setAttribute(){},get valueAsNumber(){return Number(this.value)}})}})
for(const [w,d,l,pattern] of [[19,12,32,/Inside/],[22,14,36,/Inside/],[16,10,30,/Inside/],[23,12,32,/Width is 1.00 mm above/],[18,9,33,/Depth is 1.00 mm below/],[18,11,40,/Length is 4.00 mm above/]]){
 ;[w,d,l].forEach((v,i)=>form.elements[i*3].value=v)
 form.oninput()
 assert.match(output.value,pattern)
}
form.elements[1].value=80
form.oninput()
assert.match(output.value,/valid limits/)
console.log('7 checks passed')
