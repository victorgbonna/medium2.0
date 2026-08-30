"use client";

import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Pilcrow,
  Quote,
  Redo,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo,
  Unlink,
} from "lucide-react";

import { useFileInput, useHttpServices } from "@/hooks";
import { LoadButton } from "@/components";

/* -------------------------------------------------------------------------- */
/*                              Toolbar Button                                */
/* -------------------------------------------------------------------------- */

function ToolbarButton({
  active = false,
  disabled = false,
  onClick,
  title,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={`
        inline-flex h-8 w-8 items-center justify-center rounded
        text-stone-500 transition-colors
        hover:bg-stone-100 hover:text-stone-900
        ${active ? "bg-stone-100 text-emerald-900" : ""}
        ${disabled ? "pointer-events-none opacity-40" : ""}
      `}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Toolbar Divider                               */
/* -------------------------------------------------------------------------- */

function ToolbarDivider() {
  return (
    <span
      className="mx-1 h-5 w-px bg-stone-200"
      aria-hidden="true"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*                              Editor Toolbar                                */
/* -------------------------------------------------------------------------- */

function EditorToolbar({ editor, disabled = false, onImageSelected }) {
  /*
   * Tiptap changes its internal state without automatically causing
   * React to re-render. This forces the toolbar to re-render whenever
   * the selection/content changes so active buttons stay synchronized.
   */
  const [, setEditorTick] = useState(0);

  useEffect(() => {
    if (!editor) return;

    const updateToolbar = () => {
      setEditorTick((tick) => tick + 1);
    };

    editor.on("transaction", updateToolbar);
    editor.on("selectionUpdate", updateToolbar);

    return () => {
      editor.off("transaction", updateToolbar);
      editor.off("selectionUpdate", updateToolbar);
    };
  }, [editor]);

  /* ---------------------------------------------------------------------- */
  /*                                Link                                     */
  /* ---------------------------------------------------------------------- */

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href || "";

    const url = window.prompt(
      "Enter URL",
      previousUrl || "https://"
    );

    if (url === null) {
      return;
    }

    if (url.trim() === "") {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .unsetLink()
        .run();

      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({
        href: url,
      })
      .run();
  };

  /* ---------------------------------------------------------------------- */
  /*                              Image Upload                               */
  /* ---------------------------------------------------------------------- */

  const insertImage = () => {
    const input = document.createElement("input");

    input.type = "file";
    input.accept = "image/*";

    input.onchange = () => {
      const file = input.files?.[0];

      if (!file) {
        return;
      }

      onImageSelected(file, (imageUrl) => {
        editor.chain().focus().setImage({ src: imageUrl }).run();
      });
    };

    input.click();
  };

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-stone-200 bg-stone-50 px-2 py-1.5">
      {/* ---------------------------------------------------------------- */}
      {/* Headings                                                         */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Heading 1"
        active={editor.isActive("heading", { level: 1 })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 1 })
            .run()
        }
        disabled={disabled}
      >
        <Heading1 className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Heading 2"
        active={editor.isActive("heading", { level: 2 })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 2 })
            .run()
        }
        disabled={disabled}
      >
        <Heading2 className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Heading 3"
        active={editor.isActive("heading", { level: 3 })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .toggleHeading({ level: 3 })
            .run()
        }
        disabled={disabled}
      >
        <Heading3 className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Paragraph"
        active={editor.isActive("paragraph")}
        onClick={() => editor.chain().focus().setParagraph().run()}
        disabled={disabled}
      >
        <Pilcrow className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarDivider />

      {/* ---------------------------------------------------------------- */}
      {/* Text Formatting                                                  */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Bold"
        active={editor.isActive("bold")}
        onClick={() =>
          editor.chain().focus().toggleBold().run()
        }
        disabled={disabled}
      >
        <Bold className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Italic"
        active={editor.isActive("italic")}
        onClick={() =>
          editor.chain().focus().toggleItalic().run()
        }
        disabled={disabled}
      >
        <Italic className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Underline"
        active={editor.isActive("underline")}
        onClick={() =>
          editor.chain().focus().toggleUnderline().run()
        }
        disabled={disabled}
      >
        <UnderlineIcon className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Strikethrough"
        active={editor.isActive("strike")}
        onClick={() =>
          editor.chain().focus().toggleStrike().run()
        }
        disabled={disabled}
      >
        <Strikethrough className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Inline Code"
        active={editor.isActive("code")}
        onClick={() =>
          editor.chain().focus().toggleCode().run()
        }
        disabled={disabled}
      >
        <Code className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarDivider />

      {/* ---------------------------------------------------------------- */}
      {/* Lists                                                             */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Bullet List"
        active={editor.isActive("bulletList")}
        onClick={() =>
          editor.chain().focus().toggleBulletList().run()
        }
        disabled={disabled}
      >
        <List className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Numbered List"
        active={editor.isActive("orderedList")}
        onClick={() =>
          editor.chain().focus().toggleOrderedList().run()
        }
        disabled={disabled}
      >
        <ListOrdered className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Blockquote"
        active={editor.isActive("blockquote")}
        onClick={() =>
          editor.chain().focus().toggleBlockquote().run()
        }
        disabled={disabled}
      >
        <Quote className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarDivider />

      {/* ---------------------------------------------------------------- */}
      {/* Alignment                                                         */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Align Left"
        active={editor.isActive({
          textAlign: "left",
        })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .setTextAlign("left")
            .run()
        }
        disabled={disabled}
      >
        <AlignLeft className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Align Center"
        active={editor.isActive({
          textAlign: "center",
        })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .setTextAlign("center")
            .run()
        }
        disabled={disabled}
      >
        <AlignCenter className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Align Right"
        active={editor.isActive({
          textAlign: "right",
        })}
        onClick={() =>
          editor
            .chain()
            .focus()
            .setTextAlign("right")
            .run()
        }
        disabled={disabled}
      >
        <AlignRight className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarDivider />

      {/* ---------------------------------------------------------------- */}
      {/* Links                                                             */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Add Link"
        active={editor.isActive("link")}
        onClick={setLink}
        disabled={disabled}
      >
        <LinkIcon className="h-4 w-4" />
      </ToolbarButton>

      {editor.isActive("link") && (
        <ToolbarButton
          title="Remove Link"
          onClick={() =>
            editor
              .chain()
              .focus()
              .extendMarkRange("link")
              .unsetLink()
              .run()
          }
          disabled={disabled}
        >
          <Unlink className="h-4 w-4" />
        </ToolbarButton>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Image                                                             */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Insert Image"
        onClick={insertImage}
        disabled={disabled}
      >
        <ImagePlus className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarDivider />

      {/* ---------------------------------------------------------------- */}
      {/* History                                                           */}
      {/* ---------------------------------------------------------------- */}

      <ToolbarButton
        title="Undo"
        onClick={() =>
          editor.chain().focus().undo().run()
        }
        disabled={
          disabled || !editor.can().chain().focus().undo().run()
        }
      >
        <Undo className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        title="Redo"
        onClick={() =>
          editor.chain().focus().redo().run()
        }
        disabled={
          disabled || !editor.can().chain().focus().redo().run()
        }
      >
        <Redo className="h-4 w-4" />
      </ToolbarButton>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Main Component                                */
/* -------------------------------------------------------------------------- */

export default function NewArticle() {
  const router = useRouter();
  const { getData, postData } = useHttpServices();
  const { uploadFile, previewPic } = useFileInput();
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [coverPreview, setCoverPreview] = useState("");
  const [coverPicture, setCoverPicture] = useState("");
  const coverFileRef = useRef(null);
  const editorImagesRef = useRef([]);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: () => getData({ path: "api/categories" }),
  });

  const createCategoryMutation = useMutation({
    mutationFn: (name) => postData({ path: "api/categories", body: { name } }),
    onSuccess: ({ data }) => {
      setCategory(data.category._id);
      setNewCategoryName("");
      setIsAddingCategory(false);
      categoriesQuery.refetch();
    },
  });

  const createPostMutation = useMutation({
    mutationFn: (body) => postData({ path: "api/posts", body }),
    onSuccess: ({ data }) => {
      router.push(`/article/${data.post._id}`);
  },
  });

  /*
   * This holds the complete HTML content from the editor.
   *
   * Example:
   *
   * <h2>My heading</h2>
   * <p>This is <strong>bold</strong> text.</p>
   *
   * Formatting is therefore preserved when sending it to the API.
   */
  const [editorContent, setEditorContent] = useState("");

  /* ---------------------------------------------------------------------- */
  /*                              Tiptap Editor                              */
  /* ---------------------------------------------------------------------- */

  const editor = useEditor({
    immediatelyRender: false,

    extensions: [
      /*
       * Disable StarterKit's versions of Link and Underline because
       * we configure those extensions separately below.
       */
      StarterKit.configure({
        link: false,
        underline: false,
      }),

      Underline,

      LinkExtension.configure({
        openOnClick: false,

        HTMLAttributes: {
          rel: "noreferrer noopener",
          target: "_blank",
          class: "editor-link",
        },
      }),

      Image.configure({
        HTMLAttributes: {
          class: "editor-image",
        },
      }),

      Placeholder.configure({
        placeholder: "Start writing your story...",
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],

    /*
     * Initial editor content.
     */
    content: editorContent,

    /*
     * The editor updates our React state whenever the user types,
     * formats text, inserts an image, etc.
     */
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();

      /*
       * Tiptap returns <p></p> when the editor is empty.
       * Store an empty string instead.
       */
      setEditorContent(
        html === "<p></p>" ? "" : html
      );
    },

    editorProps: {
      attributes: {
        class: [
          "prose-editor",
          "min-h-96",
          "px-0",
          "py-3",
          "font-mono",
          "text-sm",
          "leading-relaxed",
          "text-stone-800",
          "outline-none",

          "[&_h1]:mt-6",
          "[&_h1]:mb-3",
          "[&_h1]:font-serif",
          "[&_h1]:text-4xl",
          "[&_h1]:font-bold",
          "[&_h1]:text-stone-900",

          "[&_h2]:mt-6",
          "[&_h2]:mb-3",
          "[&_h2]:font-serif",
          "[&_h2]:text-3xl",
          "[&_h2]:font-bold",
          "[&_h2]:text-stone-900",

          "[&_h3]:mt-5",
          "[&_h3]:mb-2",
          "[&_h3]:font-serif",
          "[&_h3]:text-2xl",
          "[&_h3]:font-bold",
          "[&_h3]:text-stone-900",

          "[&_p]:my-4",

          "[&_ul]:my-4",
          "[&_ul]:list-disc",
          "[&_ul]:pl-7",

          "[&_ol]:my-4",
          "[&_ol]:list-decimal",
          "[&_ol]:pl-7",

          "[&_li]:my-1",

          "[&_blockquote]:my-5",
          "[&_blockquote]:border-l-2",
          "[&_blockquote]:border-emerald-900",
          "[&_blockquote]:pl-5",
          "[&_blockquote]:italic",
          "[&_blockquote]:text-stone-600",

          "[&_code]:rounded",
          "[&_code]:bg-stone-100",
          "[&_code]:px-1.5",
          "[&_code]:py-0.5",
          "[&_code]:font-mono",
          "[&_code]:text-sm",
          "[&_code]:text-emerald-900",

          "[&_pre]:my-5",
          "[&_pre]:overflow-x-auto",
          "[&_pre]:rounded",
          "[&_pre]:bg-stone-900",
          "[&_pre]:p-5",
          "[&_pre]:font-mono",
          "[&_pre]:text-sm",
          "[&_pre]:text-stone-100",

          "[&_a]:text-emerald-900",
          "[&_a]:underline",
          "[&_a]:underline-offset-2",

          "[&_img]:my-5",
          "[&_img]:h-auto",
          "[&_img]:max-w-full",
        ].join(" "),
      },
    },
  });

  /* ---------------------------------------------------------------------- */
  /*                            Cover Image                                  */
  /* ---------------------------------------------------------------------- */

  const handleCoverChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (readerEvent) => {
      setCoverPreview(readerEvent.target.result);
    };

    reader.readAsDataURL(file);
    previewPic(event);
    coverFileRef.current = file;
  };

  const handleEditorImage = (file, onUploaded) => {
    const localUrl = URL.createObjectURL(file);
    editorImagesRef.current.push({ file, localUrl });
    onUploaded(localUrl);
  };

  /* ---------------------------------------------------------------------- */
  /*                              Publish                                    */
  /* ---------------------------------------------------------------------- */

  const handlePublish = async () => {
    setIsUploadingImage(true);

    try {
      let fullContent = editorContent;

      for (const image of editorImagesRef.current) {
        const result = await uploadFile(image.file);
        if (!result.url) throw new Error(result.error || "Unable to upload editor image.");
        fullContent = fullContent.split(image.localUrl).join(result.url);
        URL.revokeObjectURL(image.localUrl);
      }

      const postData = {
        title,
        description: excerpt,
        categoryId: category,
        fullContent,
        authorName,
      };

      if (coverFileRef.current) {
        const result = await uploadFile(coverFileRef.current);
        if (!result.url) throw new Error(result.error || "Unable to upload cover image.");
        postData.coverPicture = result.url;
        setCoverPicture(result.url);
      } else if (coverPicture) {
        postData.coverPicture = coverPicture;
      }

      createPostMutation.mutate(postData);
    } catch (error) {
      window.alert(error.message || "Unable to upload image.");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleAddCategory = (event) => {
    event.preventDefault();
    if (newCategoryName.trim()) {
      createCategoryMutation.mutate(newCategoryName.trim());
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
      <Head>
        <title>Write a Story - Pen & Thoughts</title>

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
      </Head>

      {/* ------------------------------------------------------------------ */}
      {/* Header                                                             */}
      {/* ------------------------------------------------------------------ */}

      <header className="sticky top-0 z-50 bg-stone-50/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-12 lg:px-16">
          <Link
            className="font-serif text-2xl italic tracking-tight text-stone-900"
            href="/"
          >
            Pen{" "}
            <span className="text-emerald-900">
              &amp;
            </span>{" "}
            Thoughts
          </Link>

          <nav className="hidden items-center gap-12 md:flex">
            <Link
              className="font-mono text-xs font-medium uppercase tracking-widest text-stone-500 transition-colors hover:text-emerald-900"
              href="/"
            >
              Home
            </Link>

            <a
              className="font-mono text-xs font-medium uppercase tracking-widest text-stone-500 transition-colors hover:text-emerald-900"
              href="#"
            >
              Categories
            </a>
          </nav>

          <button
            aria-label="Menu"
            className="font-mono text-xs uppercase tracking-widest text-stone-500 md:hidden"
            type="button"
          >
            Menu
          </button>
        </div>

        <svg
          aria-hidden="true"
          className="h-3 w-full text-emerald-900"
          preserveAspectRatio="none"
          viewBox="0 0 400 12"
        >
          <path
            d="M0,6 Q10,0 20,6 T40,6 T60,6 T80,6 T100,6 T120,6 T140,6 T160,6 T180,6 T200,6 T220,6 T240,6 T260,6 T280,6 T300,6 T320,6 T340,6 T360,6 T380,6 T400,6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Main                                                               */}
      {/* ------------------------------------------------------------------ */}

      <main className="mx-auto w-full max-w-3xl flex-grow px-6 py-16 md:px-0">
        {/* -------------------------------------------------------------- */}
        {/* Draft / Actions                                                */}
        {/* -------------------------------------------------------------- */}

        <div className="mb-10 flex items-center justify-between border-b border-stone-300 pb-6">
          {/* <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-stone-500">
            <span>Draft</span>

            <span className="h-1 w-1 rounded-full bg-stone-300" />

            <span>Saved a few seconds ago</span>
          </div> */}

          <div className="flex gap-3">
            {/* <button
              className="border border-stone-300 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900"
              type="button"
            >
              Preview
            </button> */}

            <LoadButton
              className="bg-emerald-900 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-stone-50 transition-colors hover:bg-emerald-800"
              type="button"
              onClick={handlePublish}
              disabled={isUploadingImage || createPostMutation.isPending || !title.trim() || !excerpt.trim() || !category || !authorName.trim() || !editorContent}
              isLoading={isUploadingImage || createPostMutation.isPending}
              // loadingLabel="Publishing..."
            >
              {createPostMutation.isPending ? 'Publishing...' : 'Publish Post'}
            </LoadButton>
          </div>
        </div>

        <div className="space-y-8">
          {/* ------------------------------------------------------------ */}
          {/* Cover Image                                                   */}
          {/* ------------------------------------------------------------ */}

          <label
            className="group relative flex h-48 w-full cursor-pointer flex-col items-center justify-center overflow-hidden border border-dashed border-stone-300 bg-stone-100 transition-colors hover:border-emerald-900"
            style={
              coverPreview
                ? {
                    backgroundImage: `url(${coverPreview})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
            }
          >
            {!coverPreview && (
              <>
                <span className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-500 transition-colors group-hover:text-emerald-900">
                  Add Cover Image
                </span>

                <span className="text-xs text-stone-400">
                  Optimal size: 1200 x 630px
                </span>
              </>
            )}

            <input
              accept="image/*"
              className="absolute inset-0 cursor-pointer opacity-0"
              type="file"
              onChange={handleCoverChange}
            />
          </label>

          {/* ------------------------------------------------------------ */}
          {/* Title                                                          */}
          {/* ------------------------------------------------------------ */}

          <textarea
            className="w-full resize-none overflow-hidden border-none bg-transparent p-0 font-serif text-4xl font-bold leading-tight text-stone-900 outline-none placeholder:text-stone-300 sm:text-5xl"
            placeholder="Article title..."
            rows={Math.max(
              1,
              Math.ceil(title.length / 24)
            )}
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
          />

          {/* ------------------------------------------------------------ */}
          {/* Category / Excerpt                                             */}
          {/* ------------------------------------------------------------ */}

          <div className="flex flex-col gap-6 border-t border-stone-300 pt-6 md:flex-row">
            <div className="flex w-full flex-col gap-2 md:w-56">
              <select
                className="w-full cursor-pointer appearance-none border-b border-stone-300 bg-transparent py-2 font-mono text-xs uppercase tracking-widest text-stone-700 outline-none focus:border-emerald-900"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                disabled={categoriesQuery.isLoading}
              >
                <option value="">
                  {categoriesQuery.isLoading ? "Loading categories..." : "Select category"}
                </option>
                {categoriesQuery.data?.categories?.map((item) => (
                  <option key={item._id} value={item._id}>{item.name}</option>
                ))}
              </select>

              {isAddingCategory ? (
                <form className="flex gap-2" onSubmit={handleAddCategory}>
                  <input
                    autoFocus
                    className="min-w-0 flex-1 font-mono border-b border-stone-300 bg-transparent py-1 text-sm outline-none focus:border-emerald-900"
                    placeholder="New category"
                    value={newCategoryName}
                    onChange={(event) => setNewCategoryName(event.target.value)}
                  />
                  <button className="font-mono text-[10px] uppercase text-emerald-900" type="submit" disabled={createCategoryMutation.isPending}>
                    {createCategoryMutation.isPending ? "Adding..." : "Add"}
                  </button>
                </form>
              ) : (
                <button className="self-start font-mono text-[10px] uppercase tracking-widest text-emerald-900" type="button" onClick={() => setIsAddingCategory(true)}>
                  + Add category
                </button>
              )}
            </div>

            <div className="flex w-full flex-1 flex-col gap-4">
              <input
                className="w-full p-2 font-mono text-sm uppercase tracking-widest text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-900"
                placeholder="Author name..."
                type="text"
                value={authorName}
                onChange={(event) => setAuthorName(event.target.value)}
              />
              <input
                className="w-full p-2 text-sm font-mono uppercase tracking-widest text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-900"
                placeholder="Write a brief description..."
                type="text"
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
              />
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Rich Text Editor                                                 */}
        {/* ---------------------------------------------------------------- */}

        {editor && (
          <div className="mt-10 overflow-hidden rounded-xl border border-stone-200 bg-white">
            {/* Toolbar */}
            <EditorToolbar editor={editor} disabled={isUploadingImage} onImageSelected={handleEditorImage} />

            {/* Editor Body */}
            <div className="px-6 py-0">
              <EditorContent editor={editor} />
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* Debug / State                                                    */}
        {/* ---------------------------------------------------------------- */}

        {/* {process.env.NODE_ENV === "development" && (
          <div className="mt-8 rounded border border-dashed border-stone-300 bg-stone-100 p-4">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-500">
              Editor State
            </p>

            <p className="text-xs text-stone-500">
              Character length:{" "}
              {editorContent.length}
            </p>
          </div>
        )} */}
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                             */}
      {/* ------------------------------------------------------------------ */}

      <footer className="border-t border-stone-300">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-16 md:flex-row md:items-start md:justify-between md:px-12 lg:px-16">
          <div className="flex max-w-sm flex-col gap-3">
            <span className="font-serif text-2xl italic text-stone-900">
              Pen{" "}
              <span className="text-emerald-900">
                &amp;
              </span>{" "}
              Thoughts
            </span>

            <p className="text-sm text-stone-600">
              Editorial notes on technology, culture,
              and the quiet in between.
            </p>

            <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
              {"\u00A9 2027 Pen & Thoughts"}
            </p>
          </div>

          <nav className="flex gap-10">
            <Link
              className="font-mono text-xs uppercase tracking-widest text-stone-500 transition-colors hover:text-emerald-900"
              href="/"
            >
              Home
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}