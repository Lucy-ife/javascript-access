
const library={name:"City Central Library",location:"Downtown",books:[{title:"purple hibiscus",author:"chimamanda adichie",isAvailable:true},
    {title:"things fall apart",author:"chinua achebe",isAvailable:true},
    {title:"half of a yellow sun",author:"chimamanda adichie",isAvailable:true}]}
    console.log(library.books[1])

    let books=new Map()
    library.set("purple hibiscus","chimamanda adichie")
    library.set("things fall apart","chinua achebe")
    library.set("half of a yellow sun","chimamanda adichie")

    let author=library.get("purple hibiscus")
    console.log(author)

