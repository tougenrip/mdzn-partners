// storage-adapter-import-placeholder
import { s3Storage } from '@payloadcms/storage-s3'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Blog } from './collections/Blog'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Blog],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // Configure S3 storage for Supabase
    s3Storage({
      collections: {
        media: {
          // Option 1: Use direct public URLs (requires public bucket)
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix = '' }) => {
            const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'uploads'
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
            return `${supabaseUrl}/storage/v1/object/public/${bucket}/${prefix}${filename}`
          },
          
          // Option 2: Use Payload access control (comment out the above and uncomment below for private bucket)
          // disablePayloadAccessControl: false,
        },
      },
      bucket: process.env.SUPABASE_STORAGE_BUCKET || 'uploads',
      config: {
        credentials: {
          accessKeyId: process.env.SUPABASE_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.SUPABASE_SECRET_ACCESS_KEY || '',
        },
        region: process.env.SUPABASE_REGION || 'eu-central-1',
        endpoint: process.env.SUPABASE_STORAGE_ENDPOINT || '',
        forcePathStyle: true,
      },
    }),
  ],
})
