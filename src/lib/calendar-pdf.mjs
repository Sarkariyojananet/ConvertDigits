/*! ConvertDigits PDF third-party license notices
pdf-lib 1.17.1
MIT License

Copyright (c) 2019 Andrew Dillon

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


@pdf-lib/standard-fonts 1.0.0
MIT License

Copyright (c) 2018 Andrew Dillon

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


@pdf-lib/upng 1.0.1
MIT License

Copyright (c) 2017 Photopea

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


pako 1.0.11
(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


tslib 1.14.1
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

tslib copyright notice
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** * /




*/
// Result PDFs are generated locally. pdf-lib is loaded only when the user requests a PDF.
const A4=[595.28,841.89], MARGIN=44;
const colorMap={'–':'-','—':'-','−':'-','’':"'",'‘':"'",'′':"'",'″':'"','“':'"','”':'"','·':' / ','→':' to ','↔':' / ','\u00A0':' ','\u202F':' ','\u2011':'-'};
function printable(value,font){
 const source=String(value??'').replace(/[\r\n\t]+/g,' ').trim();
 let out='';
 for(const char of source){if(Object.hasOwn(colorMap,char)){out+=colorMap[char];continue;}try{font.encodeText(char);out+=char;}catch{const norm=char.normalize('NFKD').replace(/\p{M}/gu,'');if(!norm)continue;try{font.encodeText(norm);out+=norm;}catch{throw Error('A result contains characters that the PDF font cannot display. Use Copy results instead.');}}}
 return out.replace(/\s+/g,' ');
}
function wrap(text,font,size,maxWidth){
 const output=[];let line='';
 for(const word of text.split(' ')){
  if(font.widthOfTextAtSize(word,size)>maxWidth){if(line){output.push(line);line='';}let chunk='';for(const ch of word){if(chunk&&font.widthOfTextAtSize(chunk+ch,size)>maxWidth){output.push(chunk);chunk='';}chunk+=ch;}line=chunk;continue;}
  const next=line?line+' '+word:word;
  if(line&&font.widthOfTextAtSize(next,size)>maxWidth){output.push(line);line=word;}else line=next;
 }
 if(line||!output.length)output.push(line);
 return output;
}
/** @param {{ title: string; rows: string[][]; notes?: string[] }} options */
export async function buildCalendarPdf({title,rows,notes=[]}){
 if(typeof title!=='string'||!title.trim()||!Array.isArray(rows)||!rows.length||rows.length>30||!Array.isArray(notes)||notes.length>12||rows.some(row=>!Array.isArray(row)||row.length!==2||String(row[0]).length>200||String(row[1]).length>1000)||notes.some(x=>String(x).length>1800))throw Error('No valid conversion result to save.');
 const {PDFDocument,StandardFonts,rgb}=await import('pdf-lib');
 const pdf=await PDFDocument.create(),regular=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 const safeTitle=printable(title,bold);pdf.setTitle(safeTitle+' | ConvertDigits');pdf.setAuthor('ConvertDigits.com');pdf.setCreator('ConvertDigits calendar result');pdf.setSubject('Calendar conversion result');
 const C={navy:rgb(.10,.15,.26),blue:rgb(.14,.29,.73),muted:rgb(.36,.41,.49),line:rgb(.86,.89,.94),pale:rgb(.96,.97,.99),white:rgb(1,1,1)};
 let page,y,pageNo=0;
 function begin(){
  page=pdf.addPage(A4);pageNo++;const {width,height}=page.getSize();page.drawRectangle({x:0,y:height-105,width,height:105,color:C.navy});page.drawText('ConvertDigits.com',{x:MARGIN,y:height-37,size:12,font:bold,color:C.white});const titleLines=wrap(safeTitle,bold,20,width-MARGIN*2);let ty=height-65;for(const l of titleLines){page.drawText(l,{x:MARGIN,y:ty,size:20,font:bold,color:C.white});ty-=23;}y=Math.min(height-131,ty-22);
  page.drawLine({start:{x:MARGIN,y:41},end:{x:width-MARGIN,y:41},thickness:.7,color:C.line});page.drawText('Calendar conversion result - for reference',{x:MARGIN,y:24,size:9,font:regular,color:C.muted});page.drawText('Page '+pageNo,{x:width-MARGIN-38,y:24,size:9,font:regular,color:C.muted});
 }
 function room(height){if(y-height<64)begin();}
 begin();
 for(const [label,value] of rows){const left=wrap(printable(label,bold),bold,10,172),right=wrap(printable(value,regular),regular,12,288);const h=Math.max(left.length*14,right.length*16)+20;room(h);page.drawRectangle({x:MARGIN,y:y-h,width:A4[0]-2*MARGIN,height:h,color:C.pale,borderColor:C.line,borderWidth:.55});left.forEach((s,i)=>page.drawText(s,{x:MARGIN+11,y:y-16-i*14,size:10,font:bold,color:C.muted}));right.forEach((s,i)=>page.drawText(s,{x:MARGIN+199,y:y-16-i*16,size:12,font:regular,color:C.navy}));y-=h+3;}
 if(notes.length){y-=12;room(30);page.drawText('Calculation notes',{x:MARGIN,y:y-10,size:11,font:bold,color:C.blue});y-=26;for(const note of notes){const lines=wrap(printable(note,regular),regular,10,A4[0]-2*MARGIN-12);for(const line of lines){room(15);page.drawText(line,{x:MARGIN+5,y:y-10,size:10,font:regular,color:C.muted});y-=15;}y-=7;}}
 return pdf.save();
}
/** @param {{ title: string; filename?: string; rows: string[][]; notes?: string[] }} options */
export async function downloadCalendarPdf({title,filename,rows,notes=[]}){
 // Results are snapshots of the successful conversion, never the edited form fields.
 const bytes=await buildCalendarPdf({title,rows,notes});
 const safe=String(filename||'calendar-result.pdf').replace(/[^a-zA-Z0-9._-]/g,'-').replace(/^\.+/,'').replace(/\.pdf$/i,'').slice(0,90)||'calendar-result';
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=url;a.download=safe+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 return safe+'.pdf';
}

