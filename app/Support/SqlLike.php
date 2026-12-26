<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Query\Builder as QueryBuilder;

final class SqlLike
{
    public const ESCAPE_CHARACTER = '!';

    public static function escape(string $term): string
    {
        return str_replace(
            [self::ESCAPE_CHARACTER, '%', '_'],
            [self::ESCAPE_CHARACTER.self::ESCAPE_CHARACTER, self::ESCAPE_CHARACTER.'%', self::ESCAPE_CHARACTER.'_'],
            $term,
        );
    }

    public static function contains(string $term): string
    {
        return '%'.self::escape($term).'%';
    }

    /**
     * @template TBuilder of Builder|QueryBuilder
     *
     * @param  TBuilder  $query
     * @return TBuilder
     */
    public static function whereContains(Builder|QueryBuilder $query, string $column, string $term): Builder|QueryBuilder
    {
        $wrapped = $query->getGrammar()->wrap($column);

        return $query->whereRaw($wrapped." LIKE ? ESCAPE '!'", [self::contains($term)]);
    }

    /**
     * @template TBuilder of Builder|QueryBuilder
     *
     * @param  TBuilder  $query
     * @return TBuilder
     */
    public static function orWhereContains(Builder|QueryBuilder $query, string $column, string $term): Builder|QueryBuilder
    {
        $wrapped = $query->getGrammar()->wrap($column);

        return $query->orWhereRaw($wrapped." LIKE ? ESCAPE '!'", [self::contains($term)]);
    }
}
