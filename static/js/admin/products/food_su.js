/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded',function(){
                var n=document.querySelector('input[name="name"]');
                var s=document.querySelector('input[name="slug"]');
                if(!n||!s) return;
                s.readOnly=true;
                function f(t){
                    return t.toLowerCase().trim().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-');
                }
                function u(){ s.value=f(n.value); }
                n.addEventListener('input',u);
                u();
            });
