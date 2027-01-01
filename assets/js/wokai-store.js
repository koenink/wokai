/* Gambar di IndexedDB, data di localStorage, serta prompt standar */
(function(){
  var images=new Map(), db=null;
  function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return "idb:"+h.toString(36)+"-"+s.length}
  function fail(){alert("Penyimpanan gagal atau penuh. Ekspor library sebagai cadangan.")}
  function put(k,v){try{var t=db.transaction("img","readwrite");t.objectStore("img").put(v,k);t.onabort=fail}catch(e){fail()}}
  var ready=new Promise(function(done){
    try{
      var o=indexedDB.open("wokai",1);
      o.onupgradeneeded=function(){o.result.createObjectStore("img")};
      o.onerror=function(){done()};
      o.onsuccess=function(){
        db=o.result;
        var c=db.transaction("img").objectStore("img").openCursor();
        c.onsuccess=function(){var r=c.result;if(!r)return done();images.set(r.key,r.value);r.continue()};
        c.onerror=function(){done()};
      };
    }catch(e){done()}
  });
  window.WOKAIStore={
    ready:ready,
    parse:function(raw){return JSON.parse(raw,function(k,v){return typeof v==="string"&&v.indexOf("idb:")===0?(images.get(v)||v):v})},
    save:function(key,value){
      try{localStorage.setItem(key,JSON.stringify(value,function(k,v){
        if(!db||typeof v!=="string"||v.indexOf("data:image")!==0)return v;
        var id=hash(v);if(!images.has(id)){images.set(id,v);put(id,v)}return id;
      }));return true}catch(e){fail();return false}
    },
    prompts:function(item){
      var d=item.data||{}, base=(item.prompt&&item.prompt.base)||item.description||item.name;
      var keep=(item.prompt&&item.prompt.consistency)||"Keep the same identity, colors and details.";
      var out={
        image:base+" "+keep+" Photorealistic unless the style says otherwise, clean composition, vertical 4:5, no text, no watermark.",
        video:base+" "+keep+" Vertical 9:16, one continuous 8-second shot, natural movement, steady camera, no on-screen text."
      };
      if(item.type==="characters")out.voice="Suara untuk "+item.name+": "+(d.voice||"Bahasa Indonesia percakapan, hangat, tempo sedang, artikulasi jelas")+". Pakai suara yang sama di setiap konten; jangan meniru suara orang nyata.";
      if(item.type==="stories")delete out.image;
      return out;
    }
  };
})();
