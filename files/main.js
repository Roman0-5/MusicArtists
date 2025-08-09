/* A builder class to simplify the task of creating HTML elements */
class ElementCreator {
  constructor(tag) {
    this.element = document.createElement(tag);
  }

  id(id) {
    this.element.id = id;
    return this;
  }

  class(clazz) {
    this.element.class = clazz;
    return this;
  }

  text(content) {
    this.element.innerHTML = content;
    return this;
  }

  with(name, value) {
    this.element.setAttribute(name, value);
    return this;
  }

  listener(name, listener) {
    this.element.addEventListener(name, listener);
    return this;
  }

  append(child) {
    child.appendTo(this.element);
    return this;
  }

  prependTo(parent) {
    parent.prepend(this.element);
    return this.element;
  }

  appendTo(parent) {
    parent.append(this.element);
    return this.element;
  }

  insertBefore(parent, sibling) {
    parent.insertBefore(this.element, sibling);
    return this.element;
  }

  replace(parent, sibling) {
    parent.replaceChild(this.element, sibling);
    return this.element;
  }
}

/* A class representing a resource. This class is used per default when receiving the
   available resources from the server (see end of this file).
   You can (and probably should) rename this class to match with whatever name you
   used for your resource on the server-side.
 */
class MusicArtist {
  /* If you want to know more about this form of getters, read this:
   * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get */
  get idforDOM() {
    return `artist-${this.id}`;
  }
}

function add(resource, sibling) {
  const creator = new ElementCreator("article").id(resource.idforDOM);

  /* Task 2: Instead of the name property of the example resource, add the properties of
       your resource to the DOM. If you do not have the name property in your resource,
       start by removing the h2 element that currently represents the name. For the 
       properties of your object you can use whatever html element you feel represents
       your data best, e.g., h2, paragraphs, spans, ... 
       Also, you don't have to use the ElementCreator if you don't want to and add the
       elements manually. */

  creator.append(new ElementCreator("h2").text(resource.name)).append(
    new ElementCreator("div")
      .class("artist-info")
      .append(
        new ElementCreator("span")
          .class("age")
          .text(`${resource.age} Years old `)
      )
      .append(
        new ElementCreator("span")
          .class("debut")
          .text(`Debut Year: ${resource.debutYear} `)
      )
      .append(
        new ElementCreator("span")
          .class(`status ${resource.isActive ? "active" : "inactive"}`)
          .text(resource.isActive ? "Active" : "inactive")
      )
  );

  creator
    .append(
      new ElementCreator("button").text("Edit").listener("click", () => {
        edit(resource);
      })
    )
    .append(
      new ElementCreator("button").text("Remove").listener("click", () => {
        /* Task 3: Call the delete endpoint asynchronously using either an XMLHttpRequest
               or the Fetch API. Once the call returns successfully, remove the resource from
               the DOM using the call to remove(...) below. */
        fetch(`/api/resources/${resource.id}`, {
          method: "DELETE", // <- This call removes the resource from the DOM. Call it after (and only if) your API call succeeds!
        })
          .then((response) => {
            if (response.ok) {
              remove(resource);
              alert("KünstlerIn erfolgreich gelöscht.");
            } else {
              alert(
                "Fehler beim Löschen des Künstlers: " + response.statusText
              );
            }
          })
          .catch((error) => alert("Fehler beim löschen"));
      })
    );

  const parent = document.querySelector("main");

  if (sibling) {
    creator.replace(parent, sibling);
  } else {
    creator.insertBefore(parent, document.querySelector("#bottom"));
  }
}

function edit(resource) {
  const formCreator = new ElementCreator("form")
    .id(resource.idforDOM)
    .append(new ElementCreator("h3").text("Edit " + resource.name));

  /* Task 4 - Part 1: Instead of the name property, add the properties your resource has here!
       The label and input element used here are just an example of how you can edit a
       property of a resource, in the case of our example property name this is a label and an
       input field. Also, we assign the input field a unique id attribute to be able to identify
       it easily later when the user saves the edited data (see Task 4 - Part 2 below). 
    */

  formCreator // name
    .append(
      new ElementCreator("label").text("Name").with("for", "resource-name")
    )
    .append(
      new ElementCreator("input")
        .id("resource-name")
        .with("type", "text")
        .with("value", resource.name)
    );

  formCreator // age
    .append(
      new ElementCreator("label").text("Age").with("for", "resource-age")
    )
    .append(
      new ElementCreator("input")
        .id("resource-age")
        .with("type", "number")
        .with("value", resource.age)
    );

  formCreator // status
    .append(
      new ElementCreator("label").text("Active").with("for", "resource-active")
    )
    .append(
      new ElementCreator("input")
        .id("resource-active")
        .with("type", "checkbox")
        .with("checked", resource.isActive ? "checked" : "")
    );

  formCreator // debut year
    .append(
      new ElementCreator("label")
        .text("Debut Year")
        .with("for", "resource-debut")
    )
    .append(
      new ElementCreator("input")
        .id("resource-debut")
        .with("type", "number")
        .with("value", resource.debutYear)
    );
  /* In the end, we add the code to handle saving the resource on the server and terminating edit mode */
  formCreator
    .append(
      new ElementCreator("button")
        .text("Save")
        .listener("click", (event) => {
          /* Why do we have to prevent the default action? Try commenting this line.
          The Standard Browser behaviour is to refresh after something is edited, meaning our edits are lost since a refresh loads the Data from our Server and not the Ram */
          event.preventDefault();

          /* The user saves the resource.
               Task 4 - Part 2: We manually set the edited values from the input elements to the resource object. 
               Again, this code here is just an example of how the name of our example resource can be obtained
               and set in to the resource. The idea is that you handle your own properties here.
            */
          resource.name = document.getElementById("resource-name").value;
          resource.age = parseInt(
            document.getElementById("resource-age").value
          );
          resource.isActive =
            document.getElementById("resource-active").checked;
          resource.debutYear = parseInt(
            document.getElementById("resource-debut").value
          );
          /* Task 4 - Part 3: Call the update endpoint asynchronously. Once the call returns successfully,
               use the code below to remove the form we used for editing and again render 
               the resource in the list.
            */
          fetch(`/api/resources/${resource.id}`, {
            method: "PUT", // <- This call removes the resource from the DOM. Call it after (and only if) your API call succeeds!
          })
            .then((response) => {
              if (response.ok) {
                add(resource, document.getElementById(resource.idforDOM)); // <- Call this after the resource is updated successfully on the server
                alert("KünstlerIn erfolgreich aktualisiert.");
              } else {
                alert(
                  "Fehler beim Aktualisieren des Künstlers: " +
                    response.statusText
                );
              }
            })
            .catch((error) => alert("Fehler beim Aktualisieren"));
        })
    )
    .replace(
      document.querySelector("main"),
      document.getElementById(resource.idforDOM)
    );
}

function remove(resource) {
  document.getElementById(resource.idforDOM).remove();
}

/* Task 5 - Create a new resource is very similar to updating a resource. First, you add
   an empty form to the DOM with the exact same fields you used to edit a resource.
   Instead of PUTing the resource to the server, you POST it and add the resource that
   the server returns to the DOM (Remember, the resource returned by the server is the
    one that contains an id).
 */
function create() {
  const formCreator = new ElementCreator("form")
    .id("create-new-artist-form")
    .append(new ElementCreator("h3").text("Create new Artist"));
    formCreator // name
    .append(new ElementCreator("label").text("Name").with("for", "new-resource-name"))
    .append(
      new ElementCreator("input")
        .id("new-resource-name")
        .with("type", "text")
        .with("value", "")
    );
    formCreator // age
    .append(new ElementCreator("label").text("Age").with("for", "new-resource-age"))
    .append(
      new ElementCreator("input")
        .id("new-resource-age")
        .with("type", "number")
        .with("min", "1")
        .with("max", "150")
        .with("step", "1")
        .with("value", "")
    );
    formCreator // status
    .append(new ElementCreator("label").text("Active").with("for", "new-resource-active"))
    .append(
      new ElementCreator("input")
        .id("new-resource-active")
        .with("type", "checkbox")
        .with("checked", "")
    );
    formCreator // debut year
    .append(new ElementCreator("label").text("Debut Year").with("for", "new-resource-debut"))
    .append(
      new ElementCreator("input")
        .id("new-resource-debut")
        .with("type", "number")
        .with("min", "1900")
        .with("max", new Date().getFullYear())
        .with("step", "1")
        .with("value", "")
    ); 
  formCreator // button
  .append(new ElementCreator("button").text("Create").listener("click", (event) => {
    event.preventDefault();
    const newArtist ={
      name: document.getElementById("new-resource-name").value,
      age: parseInt(document.getElementById("new-resource-age").value),
      isActive: document.getElementById("new-resource-active").checked,
      debutYear: parseInt(document.getElementById("new-resource-debut").value)
    };
    fetch("/api/resources",{
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify(newArtist)
    })
    .then((response)=>response.json())
    .then((createdArtist) =>{
      add(Object.assign(new MusicArtist(), createdArtist));
      alert("KünstlerIn erfolgreich erstellt.");
      document.getElementById("create-new-artist-form").remove();
    })
  }))
  formCreator.insertBefore(
    document.querySelector("main"),
    document.querySelector("#top")
  );
  /* Task 5 - Part 2: Add the other properties of your resource to the form, so that the user can create a new resource with all properties. */
  //alert("Not implemeted yet!");

}

document.addEventListener("DOMContentLoaded", function (event) {
  fetch("/api/resources")
    .then((response) => response.json())
    .then((resources) => {
      for (const resource of resources) {
        add(Object.assign(new MusicArtist(), resource));
      }
    });
});
