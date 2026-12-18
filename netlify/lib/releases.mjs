// Only these previously sold editions can be recovered from old purchase links.
export const releases = {
  'product-studio': {'1.0.0':'f3c305f024edf71a84cbab38b75bd33c3946d6b306b555d8671154eb2ac8c736'},
  'video-producer': {'1.0.0':'167b1b8f2cee4ba93e2c7b4e299e6cdd4428cda97a559812140b898cfc8035a3'},
  'strategic-thinking': {
    '2.4.0': '8d91145d2e2e85892a0da7507592fa81a351e03aee164b11c9b2a5808f596452',
    '1.2.1': null,
  },
  'ai-workforce-builder': {
    '1.1.0': 'b26010f1336c7e572b6c6a210431718aadeb336b972944787b201dab59e31d75',
    '0.5.0': '01e40636c0e124786234dd8ecb98675507cfa9ebad76a956bdbb7fc4aa275919',
    '0.4.1': 'f6f6a25db7895e21928d7e2dc8cefb67819669150bba4a8f931430b7116a0577',
  },
};
export function hasRelease(product, version) {
  return Object.hasOwn(releases[product.slug], version);
}
export function releaseDigest(product, version) {
  return releases[product.slug][version];
}
