function renderMarkdown(text){
  let s = text;
  s = s.replace(/^-#\s+(.+)$/, '<small class="md-h">$1</small>');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<u>$1</u>');
  s = s.replace(/~~([^~]+)~~/g, '<s>$1</s>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/(^|[\s(])_([^_]+)_(?=$|[\s).,!])/g, '$1<em>$2</em>');
  s = s.replace(/\|\|([^|]+)\|\|/g, '<span class="md-spoiler">$1</span>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return s;
}

document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.md').forEach(function(el){
    el.innerHTML = renderMarkdown(el.textContent);
    el.classList.add('md-rendered');
  });
  document.querySelectorAll('.md-spoiler').forEach(function(el){
    el.addEventListener('click', function(){
      el.classList.add('revealed');
    });
  });
});
