export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_notifications: {
        Row: {
          created_at: string
          created_by: string
          expires_at: string | null
          id: string
          message: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          expires_at?: string | null
          id?: string
          message: string
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          expires_at?: string | null
          id?: string
          message?: string
          title?: string
        }
        Relationships: []
      }
      avatars: {
        Row: {
          character_name: string | null
          created_at: string
          id: string
          image_url: string
          movie_id: string | null
          series_id: string | null
        }
        ComputedFields: never
        Insert: {
          character_name?: string | null
          created_at?: string
          id?: string
          image_url: string
          movie_id?: string | null
          series_id?: string | null
        }
        Update: {
          character_name?: string | null
          created_at?: string
          id?: string
          image_url?: string
          movie_id?: string | null
          series_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avatars_movie_id_fkey"
            columns: ["movie_id"]
            isOneToOne: false
            referencedRelation: "movies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avatars_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "series"
            referencedColumns: ["id"]
          },
        ]
      }
      banned_users: {
        Row: {
          banned_at: string
          banned_by: string
          created_at: string
          expires_at: string | null
          id: string
          is_permanent: boolean | null
          reason: string | null
          user_code: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banned_at?: string
          banned_by: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_permanent?: boolean | null
          reason?: string | null
          user_code: string
          user_id: string
        }
        Update: {
          banned_at?: string
          banned_by?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_permanent?: boolean | null
          reason?: string | null
          user_code?: string
          user_id?: string
        }
        Relationships: []
      }
      blocked_ips: {
        Row: {
          blocked_at: string
          expires_at: string
          id: string
          ip_address: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          blocked_at?: string
          expires_at: string
          id?: string
          ip_address: string
          reason?: string | null
        }
        Update: {
          blocked_at?: string
          expires_at?: string
          id?: string
          ip_address?: string
          reason?: string | null
        }
        Relationships: []
      }
      comments: {
        Row: {
          created_at: string
          episode_id: string | null
          id: string
          movie_id: string | null
          text: string
          user_avatar: string | null
          user_id: string | null
          user_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          episode_id?: string | null
          id?: string
          movie_id?: string | null
          text: string
          user_avatar?: string | null
          user_id?: string | null
          user_name?: string
        }
        Update: {
          created_at?: string
          episode_id?: string | null
          id?: string
          movie_id?: string | null
          text?: string
          user_avatar?: string | null
          user_id?: string | null
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_movie_id_fkey"
            columns: ["movie_id"]
            isOneToOne: false
            referencedRelation: "movies"
            referencedColumns: ["id"]
          },
        ]
      }
      content_requests: {
        Row: {
          content_id: string | null
          content_type: string
          created_at: string
          id: string
          query: string
          requested_by: string | null
          status: string
          title: string
          tmdb_id: number | null
        }
        ComputedFields: never
        Insert: {
          content_id?: string | null
          content_type: string
          created_at?: string
          id?: string
          query: string
          requested_by?: string | null
          status?: string
          title: string
          tmdb_id?: number | null
        }
        Update: {
          content_id?: string | null
          content_type?: string
          created_at?: string
          id?: string
          query?: string
          requested_by?: string | null
          status?: string
          title?: string
          tmdb_id?: number | null
        }
        Relationships: []
      }
      dismissed_notifications: {
        Row: {
          dismissed_at: string
          id: string
          notification_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          dismissed_at?: string
          id?: string
          notification_id: string
          user_id: string
        }
        Update: {
          dismissed_at?: string
          id?: string
          notification_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dismissed_notifications_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "admin_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      episode_notifications: {
        Row: {
          created_at: string
          episode_id: string
          id: string
          is_read: boolean | null
          series_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          episode_id: string
          id?: string
          is_read?: boolean | null
          series_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          episode_id?: string
          id?: string
          is_read?: boolean | null
          series_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "episode_notifications_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "episode_notifications_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "series"
            referencedColumns: ["id"]
          },
        ]
      }
      episodes: {
        Row: {
          created_at: string
          description: string | null
          duration: string | null
          episode: number
          id: string
          intro_end: number | null
          intro_start: number | null
          season: number
          series_id: string
          thumbnail: string | null
          title: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration?: string | null
          episode?: number
          id?: string
          intro_end?: number | null
          intro_start?: number | null
          season?: number
          series_id: string
          thumbnail?: string | null
          title?: string | null
          video_url?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          duration?: string | null
          episode?: number
          id?: string
          intro_end?: number | null
          intro_start?: number | null
          season?: number
          series_id?: string
          thumbnail?: string | null
          title?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "episodes_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "series"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          movie_id: string | null
          series_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          movie_id?: string | null
          series_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          movie_id?: string | null
          series_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_movie_id_fkey"
            columns: ["movie_id"]
            isOneToOne: false
            referencedRelation: "movies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "favorites_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "series"
            referencedColumns: ["id"]
          },
        ]
      }
      followed_series: {
        Row: {
          created_at: string
          id: string
          series_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          series_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          series_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "followed_series_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "series"
            referencedColumns: ["id"]
          },
        ]
      }
      linked_accounts: {
        Row: {
          created_at: string
          id: string
          linked_user_id: string
          primary_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          linked_user_id: string
          primary_user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          linked_user_id?: string
          primary_user_id?: string
        }
        Relationships: []
      }
      live_channels: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          iframe_url: string
          is_featured: boolean | null
          is_live: boolean | null
          thumbnail: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          iframe_url: string
          is_featured?: boolean | null
          is_live?: boolean | null
          thumbnail?: string | null
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          iframe_url?: string
          is_featured?: boolean | null
          is_live?: boolean | null
          thumbnail?: string | null
          title?: string
        }
        Relationships: []
      }
      movies: {
        Row: {
          category: string | null
          cover: string | null
          created_at: string
          description: string | null
          duration: string | null
          id: string
          is_featured: boolean | null
          is_release: boolean | null
          pending_content: boolean
          rating: string | null
          release_year: number | null
          thumbnail: string | null
          title: string
          tmdb_id: number | null
          video_url: string | null
          video_url_part2: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          cover?: string | null
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          is_featured?: boolean | null
          is_release?: boolean | null
          pending_content?: boolean
          rating?: string | null
          release_year?: number | null
          thumbnail?: string | null
          title: string
          tmdb_id?: number | null
          video_url?: string | null
          video_url_part2?: string | null
        }
        Update: {
          category?: string | null
          cover?: string | null
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          is_featured?: boolean | null
          is_release?: boolean | null
          pending_content?: boolean
          rating?: string | null
          release_year?: number | null
          thumbnail?: string | null
          title?: string
          tmdb_id?: number | null
          video_url?: string | null
          video_url_part2?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          id: string
          profile_completed: boolean | null
          user_code: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          id: string
          profile_completed?: boolean | null
          user_code: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          id?: string
          profile_completed?: boolean | null
          user_code?: string
          username?: string | null
        }
        Relationships: []
      }
      ratings: {
        Row: {
          created_at: string
          id: string
          movie_id: string | null
          rating: number
          series_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          movie_id?: string | null
          rating: number
          series_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          movie_id?: string | null
          rating?: number
          series_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ratings_movie_id_fkey"
            columns: ["movie_id"]
            isOneToOne: false
            referencedRelation: "movies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "series"
            referencedColumns: ["id"]
          },
        ]
      }
      series: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          is_featured: boolean | null
          is_release: boolean | null
          pending_content: boolean
          rating: string | null
          release_year: number | null
          thumbnail: string | null
          title: string
          tmdb_id: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_featured?: boolean | null
          is_release?: boolean | null
          pending_content?: boolean
          rating?: string | null
          release_year?: number | null
          thumbnail?: string | null
          title: string
          tmdb_id?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_featured?: boolean | null
          is_release?: boolean | null
          pending_content?: boolean
          rating?: string | null
          release_year?: number | null
          thumbnail?: string | null
          title?: string
          tmdb_id?: number | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      sub_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          is_primary: boolean | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          is_primary?: boolean | null
          name: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          is_primary?: boolean | null
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      subtitles: {
        Row: {
          created_at: string | null
          episode_id: string | null
          id: string
          language: string
          movie_id: string | null
          subtitle_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          episode_id?: string | null
          id?: string
          language?: string
          movie_id?: string | null
          subtitle_url: string
        }
        Update: {
          created_at?: string | null
          episode_id?: string | null
          id?: string
          language?: string
          movie_id?: string | null
          subtitle_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "subtitles_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subtitles_movie_id_fkey"
            columns: ["movie_id"]
            isOneToOne: false
            referencedRelation: "movies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          created_at: string
          id: string
          notifications_enabled: boolean | null
          parental_control_enabled: boolean | null
          parental_control_max_rating: string | null
          parental_control_pin: string | null
          preferred_audio_language: string | null
          preferred_subtitle_language: string | null
          theme: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notifications_enabled?: boolean | null
          parental_control_enabled?: boolean | null
          parental_control_max_rating?: string | null
          parental_control_pin?: string | null
          preferred_audio_language?: string | null
          preferred_subtitle_language?: string | null
          theme?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notifications_enabled?: boolean | null
          parental_control_enabled?: boolean | null
          parental_control_max_rating?: string | null
          parental_control_pin?: string | null
          preferred_audio_language?: string | null
          preferred_subtitle_language?: string | null
          theme?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vip_users: {
        Row: {
          added_by: string
          allow_devtools: boolean | null
          created_at: string
          id: string
          no_ads: boolean | null
          no_ip_ban: boolean | null
          reason: string | null
          user_code: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by: string
          allow_devtools?: boolean | null
          created_at?: string
          id?: string
          no_ads?: boolean | null
          no_ip_ban?: boolean | null
          reason?: string | null
          user_code: string
          user_id: string
        }
        Update: {
          added_by?: string
          allow_devtools?: boolean | null
          created_at?: string
          id?: string
          no_ads?: boolean | null
          no_ip_ban?: boolean | null
          reason?: string | null
          user_code?: string
          user_id?: string
        }
        Relationships: []
      }
      watched_episodes: {
        Row: {
          completed: boolean | null
          episode_id: string
          id: string
          progress_seconds: number | null
          user_id: string
          watched_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          episode_id: string
          id?: string
          progress_seconds?: number | null
          user_id: string
          watched_at?: string
        }
        Update: {
          completed?: boolean | null
          episode_id?: string
          id?: string
          progress_seconds?: number | null
          user_id?: string
          watched_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "watched_episodes_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      watched_movies: {
        Row: {
          completed: boolean | null
          id: string
          movie_id: string
          progress_seconds: number | null
          user_id: string
          watched_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          id?: string
          movie_id: string
          progress_seconds?: number | null
          user_id: string
          watched_at?: string
        }
        Update: {
          completed?: boolean | null
          id?: string
          movie_id?: string
          progress_seconds?: number | null
          user_id?: string
          watched_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "watched_movies_movie_id_fkey"
            columns: ["movie_id"]
            isOneToOne: false
            referencedRelation: "movies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_user_code: { Args: Record<PropertyKey, never>; Returns: string }
      get_auth_email_by_username: {
        Args: { _username: string }
        Returns: string
      }
      get_linked_profile_safe: {
        Args: { profile_id: string }
        Returns: {
          avatar_url: string
          id: string
          user_code: string
          username: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_user_banned: {
        Args: { _user_id: string }
        Returns: {
          expires_at: string
          is_banned: boolean
          reason: string
        }[]
      }
      is_user_vip: {
        Args: { _user_id: string }
        Returns: {
          allow_devtools: boolean
          is_vip: boolean
          no_ads: boolean
          no_ip_ban: boolean
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
