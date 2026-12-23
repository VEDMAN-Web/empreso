/** Facts about the page in the format that search engines read. */
export const JsonLd = ({ data }: { data: object | object[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
