import rss from '@astrojs/rss';
import { publicEntries } from '../lib/content';
export async function GET(context:any){const entries=await publicEntries();return rss({title:'NUR — แสงแห่งความรู้',description:'เนื้อหาที่ผ่านการตรวจทานจาก NUR',site:context.site,items:entries.map(e=>({title:e.data.title,description:e.data.description,pubDate:e.data.publishedDate!,link:e.data.contentType==='video'?`/videos/${e.data.slug}/`:`/articles/${e.data.slug}/`}))})}
