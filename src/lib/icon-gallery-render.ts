import {drawIcon, type Artwork, type Variant} from './icon-variants';
import legacyJson from './icon-legacy-variants.json';
const legacy = legacyJson as Record<string, Record<Variant,string>>;
const legacyAccent = '#3f5f8a';
const defaultWeight = (mode: Variant) => mode === 'outline' ? .95 : 1.65;
export function galleryIcon(item: Artwork, mode: Variant, size:number, weight:number, color:string, viewBox:string, grid=false) {
  if (!Number.isFinite(size) || size < 16 || size > 192 || !Number.isFinite(weight) || weight < .75 || weight > 3 || !/^#[0-9a-f]{6}$/i.test(color)) throw new Error('Invalid icon settings');
  const template = item.geometry ? drawIcon(item,mode,size,weight,color,viewBox) : legacy[item.id]?.[mode];
  if (!template) throw new Error('Missing catalog artwork: '+item.id);
  let markup = template;
  let anchor = weight;
  if (!item.geometry) {
    anchor = defaultWeight(mode);
    markup = markup.replace(/^<svg[^>]+>/,tag=>tag.replace(/\b(width|height)="\d+"/g,(_,key)=>key+'="'+size+'"'))
      .replaceAll(legacyAccent,color);
  }
  if (grid) {
    markup = markup.replaceAll(color,'currentColor').replaceAll(/\bstroke-width="([\d.]+)"/g,(attr,raw) => {
      const ratio=Number((Number(raw)/anchor).toFixed(6));
      return attr+' style="stroke-width:calc(var(--gallery-weight) * '+ratio+')"';
    });
    // Keep inline preview masks separate from the corresponding tile's mask.
    markup = markup.replaceAll(/(id="|url\(#)(cut-[^")]+)/g,(_, lead, id)=>lead+'grid-'+id);
    markup = markup.replace(/^<svg /,'<svg aria-hidden="true" focusable="false" ');
  } else if (!item.geometry) {
    markup = markup.replaceAll(/\bstroke-width="([\d.]+)"/g,(_,raw)=>'stroke-width="'+Number((Number(raw)*weight/anchor).toFixed(3))+'"');
  }
  return markup;
}
