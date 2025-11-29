import Book from '../models/Book.js';

export async function createBook(req,res){
  if(!req.user.permissions.includes('create_books'))
    return res.status(403).json({error:'Denied'});
  const book = await Book.create(req.body);
  res.json(book);
}

export async function getBook(req,res){
  const book = await Book.findById(req.params.id);
  res.json(book);
}

export async function getBooks(req,res){
  const filters = {disabled:false};
  const q = req.query;

  if(q.genre) filters.genre=q.genre;
  if(q.author) filters.author=q.author;
  if(q.publisher) filters.publisher=q.publisher;
  if(q.title) filters.title=q.title;
  if(q.available) filters.available=q.available==='true';

  const page = Number(q.page)||1;
  const limit = 5;
  const skip = (page-1)*limit;

  const books = await Book.find(filters).skip(skip).limit(limit).select('title');
  const total = await Book.countDocuments(filters);

  res.json({
    data: books,
    pagination:{
      page,
      maxPage: Math.ceil(total/limit),
      perPage: limit
    }
  });
}

export async function updateBook(req,res){
  if(!req.user.permissions.includes('edit_books'))
    return res.status(403).json({error:'Denied'});
  const updated = await Book.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(updated);
}

export async function deleteBook(req,res){
  if(!req.user.permissions.includes('disable_books'))
    return res.status(403).json({error:'Denied'});
  const updated = await Book.findByIdAndUpdate(req.params.id,{disabled:true},{new:true});
  res.json(updated);
}
