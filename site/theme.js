(()=>{try{const value=localStorage.getItem("atlas-theme");document.documentElement.dataset.theme=value==="light"?"light":"dark"}catch{document.documentElement.dataset.theme="dark"}})();
