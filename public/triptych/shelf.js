(() => {
  const filter = document.querySelector('#filter');
  const books = [...document.querySelectorAll('[data-terms]')];
  function search(){
    const terms = filter.value.trim().toLowerCase().split(/\s+/);
    let count=0;
    for(const book of books){
      book.hidden = !terms.every(term=>book.dataset.terms.includes(term));
      if(!book.hidden) count++;
    }
    document.querySelector('#count').textContent=count+(count===1?' item':' items');
    document.querySelector('.empty').hidden=count!==0;
  }
  filter.oninput=search;
  search();
})();
